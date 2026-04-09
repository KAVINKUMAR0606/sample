import { useCallback, useState } from "react";
import { useNavigate }            from "react-router-dom";
import { exportToPDF }            from "../utils/pdfExport";
import { exportToDOCX }           from "../utils/docxExport";
import { DEFAULT_BLOCK_SETTINGS } from "../constants/design";
import { getTemplatePreset }      from "../templates/templateConfig";

export function useResumeActions({
  resumes,
  setActiveId,
  createResume,
  duplicateResume,
  loadResume,
  update,
  setTemplate,
  setDesign,
  setSections,
  setShowTemplateModal,
  resumeData,
}) {
  const navigate = useNavigate();
  const [pdfLoading,  setPdfLoading]  = useState(false);
  const [docxLoading, setDocxLoading] = useState(false);

  const handleSwitchResume = useCallback((id) => {
    const target = resumes.find(r => r.id === id);
    if (!target) return;
    setActiveId(id);
    loadResume(target);
  }, [resumes, setActiveId, loadResume]);

  const handleCreateResume = useCallback(() => {
    const r = createResume({ name: `Resume ${resumes.length + 1}` });
    loadResume(r);
  }, [createResume, resumes.length, loadResume]);

  const handleDuplicateResume = useCallback((id) => {
    duplicateResume(id);
  }, [duplicateResume]);

  const handleTemplateChange = useCallback((t, profileSections) => {
    setTemplate(t);
    const preset = getTemplatePreset(t);
    if (preset) {
      setDesign(prev => ({
        ...prev,
        ...preset.design,
        photo:         prev.photo,
        blockSettings: prev.blockSettings || DEFAULT_BLOCK_SETTINGS,
        blockStyles:   prev.blockStyles   || {},
      }));
      setSections(profileSections || preset.sections);
    }
    setShowTemplateModal(false);
  }, [setTemplate, setDesign, setSections, setShowTemplateModal]);

  const downloadPDF = useCallback(async () => {
    setPdfLoading(true);
    try { await exportToPDF("resume-print-area"); }
    finally { setPdfLoading(false); }
  }, []);

  const downloadDOCX = useCallback(async () => {
    if (!resumeData) return;
    setDocxLoading(true);
    try {
      const name = resumeData.personal?.name?.trim().replace(/\s+/g, "_") || "resume";
      await exportToDOCX(resumeData, `${name}.docx`);
    } finally {
      setDocxLoading(false);
    }
  }, [resumeData]);

  const handleImport = useCallback((text) => {
    const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
    if (lines[0]) update("personal", "name",  lines[0]);
    const email = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
    if (email)   update("personal", "email", email[0]);
    const phone = text.match(/(\+?\d[\d\s\-().]{7,}\d)/);
    if (phone)   update("personal", "phone", phone[0].trim());
    navigate("/builder");
  }, [update, navigate]);

  return {
    pdfLoading,
    docxLoading,
    handleSwitchResume,
    handleCreateResume,
    handleDuplicateResume,
    handleTemplateChange,
    downloadPDF,
    downloadDOCX,
    handleImport,
  };
}
