'use client'

import { useState } from 'react'
import { pdf } from '@react-pdf/renderer'
import { Resume } from '@/types/resume'
import ResumePDF from './ResumePDF'
import Button from '@/components/ui/Button'
import { Download, Loader2 } from 'lucide-react'

interface PDFDownloadButtonProps {
  resume: Resume
}

export default function PDFDownloadButton({ resume }: PDFDownloadButtonProps) {
  const [loading, setLoading] = useState(false)

  const handleDownload = async () => {
    setLoading(true)
    try {
      const blob = await pdf(<ResumePDF resume={resume} />).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${resume.title || 'resume'}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
    setLoading(false)
  }

  return (
    <Button onClick={handleDownload} disabled={loading} variant="primary">
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Download PDF
        </>
      )}
    </Button>
  )
}