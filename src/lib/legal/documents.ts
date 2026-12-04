export async function readLegalFile(file: File): Promise<string> {
 if(file.size>20*1024*1024)throw new Error('Select a document smaller than 20 MB.');
 const buffer=await file.arrayBuffer();
 if(file.name.toLowerCase().endsWith('.docx')){const mammoth=await import('mammoth/mammoth.browser');return (await mammoth.extractRawText({arrayBuffer:buffer})).value;}
 if(file.name.toLowerCase().endsWith('.pdf')){
 const pdfjs=await import('pdfjs-dist');const worker=await import('pdfjs-dist/build/pdf.worker.min.mjs?url');pdfjs.GlobalWorkerOptions.workerSrc=worker.default;
 const task=pdfjs.getDocument({data:new Uint8Array(buffer)});const pdf=await task.promise;let text='';
 for(let page=1;page<=pdf.numPages;page++){const content=await(await pdf.getPage(page)).getTextContent();text+=content.items.map(item=>'str' in item?item.str+('hasEOL' in item&&item.hasEOL?'\n':' '):'').join('')+'\n';}await task.destroy();
 if(text.trim().length<20)throw new Error('This PDF has no readable text. Upload a text-based PDF or DOCX; scanned documents require OCR.');return text;
 }
 throw new Error('Please upload a PDF or DOCX document.');
}
