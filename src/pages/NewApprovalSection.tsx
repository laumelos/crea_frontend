'use client';

import PageHeader from "@/components/shared/layout/PageHeader";
import { Upload } from "@/components/ui/Upload";
import { useState } from "react";
import { Button as UIButton } from "../components/ui/Button";
import { FileText, Check, FilePlus, Trash2 } from "lucide-react";
import { IoCloudUploadOutline, IoAlertCircleOutline } from "react-icons/io5";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../components/ui/Select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../components/ui/Dialog";
import { useRouter } from "next/navigation";

interface FileUpload {
  id: string;
  file: File;
  progress: number;
  completed: boolean;
}

export default function NovoAproveitamentoSection() {
  const router = useRouter();
  const [historicoFile, setHistoricoFile] = useState<FileUpload | null>(null);
  const [ementaFile, setEmentaFile] = useState<FileUpload | null>(null);
  const [cursoSelecionado, setCursoSelecionado] = useState("");
  const [gradeSelecionada, setGradeSelecionada] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFileUpload = (
    file: File,
    type: 'historico' | 'ementa'
  ) => {
    const newFile: FileUpload = {
      id: Math.random().toString(36),
      file,
      progress: 0,
      completed: false,
    };

    // Simular upload
    const interval = setInterval(() => {
      newFile.progress += 10;
      if (newFile.progress >= 100) {
        newFile.completed = true;
        clearInterval(interval);
      }
      
      if (type === 'historico') {
        setHistoricoFile({ ...newFile });
      } else {
        setEmentaFile({ ...newFile });
      }
    }, 200);

    if (type === 'historico') {
      setHistoricoFile(newFile);
    } else {
      setEmentaFile(newFile);
    }
  };

  const handleDelete = (type: 'historico' | 'ementa') => {
    if (type === 'historico') {
      setHistoricoFile(null);
    } else {
      setEmentaFile(null);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const isEnabled = Boolean(
    historicoFile?.completed &&
    ementaFile?.completed &&
    cursoSelecionado &&
    gradeSelecionada
  );

  const handleIniciarAnalise = () => {
    if (isEnabled) {
      setIsModalOpen(true);
    }
  };

  return (
    <div className="space-y-12">
      <PageHeader 
        title="Novo Aproveitamento" 
        description="Aqui você pode enviar o histórico acadêmico do aluno para iniciar a análise automática de aproveitamento." 
      />

      {/* Seção de Upload */}
      <div className="space-y-6 bg-white p-4 sm:p-6 md:p-8 rounded-lg">
        <div>
          <h3 className="text-base font-medium text-gray-700 mb-1">
            Anexe os documentos do IES de origem do aluno
          </h3>
          <p className="text-sm text-gray-500! flex items-start sm:items-center gap-2">
            <IoAlertCircleOutline size={16} className="text-gray-500! mt-0.5 sm:mt-0" />
            Se o arquivo estiver com má qualidade de digitalização a análise poderá ser imprecisa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Upload Histórico */}
          <div>
            <Upload.Root>
              {historicoFile ? (
                <div className="w-full bg-[var(--color-primary-200)] rounded-lg p-4">
                  {/* Ícone PDF */}
                  <div className="flex flex-col items-center mb-4">
                    <div className="w-16 h-16 bg-red-500 rounded flex items-center justify-center mb-2">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs text-[var(--color-primary-600)] font-medium">PDF</span>
                  </div>
                  
                  {/* Nome e status */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Check className="w-4 h-4 text-[var(--color-primary-500)] flex-shrink-0" />
                      <span className="text-xs text-[var(--color-primary-500)] font-medium">Completo</span>
                    </div>
                    <Trash2 
                      className="w-4 h-4 text-[var(--color-primary-300)] hover:text-[var(--color-secondary-red)] cursor-pointer"
                      onClick={() => handleDelete('historico')}
                    />
                  </div>
                  
                  {/* Nome do arquivo e tamanho */}
                  <div className="text-sm text-[var(--color-primary-600)] truncate">
                    {historicoFile.file.name} {formatFileSize(historicoFile.file.size)}
                  </div>
                  
                  {/* Progress bar durante upload */}
                  {!historicoFile.completed && (
                    <div className="mt-3">
                      <Upload.Progress value={historicoFile.progress} />
                      <div className="text-xs text-[var(--color-primary-300)] mt-1 text-center">
                        {historicoFile.progress}%
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <IoCloudUploadOutline size={48} className="text-blue-500" />
                  <Upload.Title>Histórico de disciplinas</Upload.Title>
                  <Upload.Subtitle>
                    Escolha um arquivo ou arraste e solte aqui.
                    <br />
                    Formatos suportados: PDF, PNG
                    <br />
                    Tamanho máximo: 5 MB.
                  </Upload.Subtitle>
                  <Upload.Label htmlFor="historico-upload">
                    Selecionar arquivo
                  </Upload.Label>
                  <Upload.Input 
                    id="historico-upload"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file, 'historico');
                    }}
                  />
                </>
              )}
            </Upload.Root>
          </div>

          {/* Upload Ementa */}
          <div>
            <Upload.Root>
              {ementaFile ? (
                <div className="w-full bg-[var(--color-primary-200)] rounded-lg p-4">
                  {/* Ícone PDF */}
                  <div className="flex flex-col items-center mb-4">
                    <div className="w-16 h-16 bg-red-500 rounded flex items-center justify-center mb-2">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs text-[var(--color-primary-600)] font-medium">PDF</span>
                  </div>
                  
                  {/* Nome e status */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Check className="w-4 h-4 text-[var(--color-primary-500)] flex-shrink-0" />
                      <span className="text-xs text-[var(--color-primary-500)] font-medium">Completo</span>
                    </div>
                    <Trash2 
                      className="w-4 h-4 text-[var(--color-primary-300)] hover:text-[var(--color-secondary-red)] cursor-pointer"
                      onClick={() => handleDelete('ementa')}
                    />
                  </div>
                  
                  {/* Nome do arquivo e tamanho */}
                  <div className="text-sm text-[var(--color-primary-600)] truncate">
                    {ementaFile.file.name} {formatFileSize(ementaFile.file.size)}
                  </div>
                  
                  {/* Progress bar durante upload */}
                  {!ementaFile.completed && (
                    <div className="mt-3">
                      <Upload.Progress value={ementaFile.progress} />
                      <div className="text-xs text-[var(--color-primary-300)] mt-1 text-center">
                        {ementaFile.progress}%
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <IoCloudUploadOutline size={48} className="text-blue-500" />
                  <Upload.Title>Ementa da disciplina</Upload.Title>
                  <Upload.Subtitle>
                    Escolha um arquivo ou arraste e solte aqui.
                    <br />
                    Formatos suportados: PDF, PNG
                    <br />
                    Tamanho máximo: 5 MB.
                  </Upload.Subtitle>
                  <Upload.Label htmlFor="ementa-upload">
                    Selecionar arquivo
                  </Upload.Label>
                  <Upload.Input 
                    id="ementa-upload"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file, 'ementa');
                    }}
                  />
                </>
              )}
            </Upload.Root>
          </div>
        </div>

        {/* Selects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div>
            <label className="block text-sm font-medium text-[var(--color-primary-600)] mb-2">
              Selecione o curso em que o aluno deseja ingressar
            </label>
            <Select value={cursoSelecionado} onValueChange={setCursoSelecionado}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="engenharia">Engenharia de Software</SelectItem>
                <SelectItem value="ads">Análise e Desenvolvimento de Sistemas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--color-primary-600)] mb-2">
              Selecione uma grade do curso para realizar a análise
            </label>
            <Select value={gradeSelecionada} onValueChange={setGradeSelecionada}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">Grade 2024</SelectItem>
                <SelectItem value="2023">Grade 2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Botão Iniciar Análise */}
        <div className="flex justify-center md:justify-end">
          <UIButton
            label="Iniciar análise"
            buttonIcon="arrow"
            size="xl"
            active={isEnabled}
            disabled={!isEnabled}
            onClick={handleIniciarAnalise}
          />
        </div>
      </div>

      {/* Modal de Sucesso */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="flex flex-col items-center text-center space-y-4">
            {/* Círculo azul com checkmark */}
            <div className="w-20 h-20 rounded-full bg-[var(--color-primary-500)] flex items-center justify-center">
              <Check className="w-10 h-10 text-white" strokeWidth={3} />
            </div>
            
            <DialogTitle className="text-2xl font-semibold text-[var(--color-primary-600)]!">
              Documento enviado com sucesso!
            </DialogTitle>
            
            <DialogDescription className="text-base text-center text-[var(--color-primary-300)]!">
              A análise automática está sendo processada. Você poderá acompanhar o resultado na seção 'Aproveitamentos'.
            </DialogDescription>
          </DialogHeader>

          {/* Botões */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={() => {
                setIsModalOpen(false);
                router.push('/approval');
              }}
              className="flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-sm bg-[var(--color-primary-200)] text-[var(--color-primary-300)]! hover:bg-[var(--color-primary-300)] hover:text-[var(--color-primary-50)]! transition-all duration-150 cursor-pointer w-full"
            >
              <FileText size={18} />
              Aproveitamentos
            </button>
            <button
              onClick={() => {
                setIsModalOpen(false);
                // Resetar formulário
                setHistoricoFile(null);
                setEmentaFile(null);
                setCursoSelecionado("");
                setGradeSelecionada("");
              }}
              className="flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-sm bg-[var(--color-primary-500)] text-[var(--color-primary-50)]! hover:opacity-90 transition-all duration-150 cursor-pointer w-full"
            >
              <FilePlus size={18} />
              Novo aproveitamento
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}