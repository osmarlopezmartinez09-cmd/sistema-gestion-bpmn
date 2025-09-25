import { useEffect, useRef } from "react";
import BpmnJS from "bpmn-js";

// Estilos necesarios de bpmn-js
import "bpmn-js/dist/assets/diagram-js.css";
import "bpmn-js/dist/assets/bpmn-font/css/bpmn.css";

export default function Procesos() {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const bpmnModelerRef = useRef<BpmnJS | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const bpmnModeler = new BpmnJS({ container: canvasRef.current });
    bpmnModelerRef.current = bpmnModeler;

    const diagramXML = `<?xml version="1.0" encoding="UTF-8"?>
      ... aquí tu XML de ejemplo ...
    `;

    bpmnModeler.importXML(diagramXML).catch((err) => {
      console.error("❌ Error al cargar el diagrama BPMN:", err);
    });

    return () => {
      bpmnModeler.destroy();
    };
  }, []);

  const handleExport = async () => {
    if (bpmnModelerRef.current) {
      const { xml } = await bpmnModelerRef.current.saveXML({ format: true });
      console.log("📄 BPMN XML exportado:", xml);
      alert("El proceso fue exportado. Revisa la consola (F12).");
    }
  };

  const handleDownload = async () => {
    if (bpmnModelerRef.current) {
      const { xml } = await bpmnModelerRef.current.saveXML({ format: true });
      const blob = new Blob([xml], { type: "application/xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "proceso.bpmn";
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📊 Procesos Administrativos (BPMN)</h1>
      <div className="flex gap-2 mb-4">
        <button
          onClick={handleExport}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Exportar (Consola)
        </button>
        <button
          onClick={handleDownload}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Descargar BPMN
        </button>
      </div>
      <div ref={canvasRef} className="w-full h-[600px] border border-gray-400 rounded" />
    </div>
  );
}
