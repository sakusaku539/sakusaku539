import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportToPdf(element: HTMLElement, filename: string = 'report.pdf'): Promise<void> {
  // html2canvasでHTML要素をキャンバスに変換
  const canvas = await html2canvas(element, {
    scale: 2, // 高解像度
    useCORS: true,
    logging: false,
    backgroundColor: '#F0F4FF', // 背景色
  });

  const imgData = canvas.toDataURL('image/png');
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;

  // A4サイズ（横向きも考慮）
  const pdf = new jsPDF({
    orientation: imgWidth > imgHeight ? 'landscape' : 'portrait',
    unit: 'px',
    format: [imgWidth, imgHeight],
  });

  pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
  pdf.save(filename);
}
