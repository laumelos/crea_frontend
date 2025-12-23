'use client';

import PageHeader from "@/components/shared/layout/PageHeader";
import { Upload } from "@/components/ui/Upload";
import { useState, useEffect } from "react";
import { Button as UIButton } from "../components/ui/Button";
import { FileText, Check, FilePlus, Trash2 } from "lucide-react";
import { IoCloudUploadOutline, IoAlertCircleOutline } from "react-icons/io5";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../components/ui/Select";
import  ResultModal  from "@/components/shared/ResultModal"
import { useRouter } from "next/navigation";
import axios from "axios";
import {api} from "@/infra/http/api"
import { kyApi } from "@/infra/http/ky-api";

interface FileUpload {
  id: string;
  file: File;
  progress: number;
  completed: boolean;
}

interface CursoData {
  CURSO: string;
  CODGRADES: string[];
}

export default function NovoAproveitamentoSection() {
  const router = useRouter();
  const [historicoFile, setHistoricoFile] = useState<FileUpload | null>(null);
  const [ementaFile, setEmentaFile] = useState<FileUpload | null>(null);
  const [cursoSelecionado, setCursoSelecionado] = useState("");
  const [gradeSelecionada, setGradeSelecionada] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // Estados para os dados da API
  const [cursosData, setCursosData] = useState<CursoData[]>([]);
  const [gradesDisponiveis, setGradesDisponiveis] = useState<string[]>([]);
  const [loadingCursos, setLoadingCursos] = useState(false);

  // Buscar cursos ao montar o componente
  useEffect(() => {
    buscarCursos();
  }, []);

  // Atualizar grades quando um curso for selecionado
  useEffect(() => {
    if (cursoSelecionado) {
      const cursoEncontrado = cursosData.find(c => c.CURSO === cursoSelecionado);
      if (cursoEncontrado) {
        setGradesDisponiveis(cursoEncontrado.CODGRADES);
      }
      // Limpar grade selecionada quando trocar de curso
      setGradeSelecionada("");
    } else {
      setGradesDisponiveis([]);
      setGradeSelecionada("");
    }
  }, [cursoSelecionado, cursosData]);

  const buscarCursos = async () => {
    try {
      setLoadingCursos(true);
      const response = await kyApi.get<CursoData[]>("coordenador/cursos").json();
      
      setCursosData(response);  
    } catch (error) {
      console.error("Erro ao buscar cursos:", error);
      setUploadError("Erro ao carregar cursos");
    } finally {
      setLoadingCursos(false);
    }
  };

  const MAX_HISTORICO_SIZE = 10 * 1024 * 1024; // 10 MB
  const MAX_EMENTA_SIZE = 20 * 1024 * 1024;   // 20 MB


 function validateFileSize(file: File, maxSize: number) {
  if (file.size > maxSize) {
    const maxMb = maxSize / (1024 * 1024);
    setUploadError(`O arquivo excede o tamanho máximo de ${maxMb} MB.`);
    return false;
  }
  return true;
}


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

  async function uploadArquivos(historico: File, ementa: File) {
    const fd = new FormData();
    fd.append("historico_pdf", historico, historico.name);
    fd.append("ementa_pdf", ementa, ementa.name);
    fd.append("cursoDestino", cursoSelecionado);
    fd.append("gradeDestino", gradeSelecionada);
      
    console.log("FormData sendo enviado:");
    for (let [key, value] of fd.entries()) {
      console.log(key, value); 
    }
    console.log(fd)

    try {
      const response = await api.post("/ementas/upload", fd, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            console.log(`Upload: ${percentCompleted}%`);
          }
        },
      });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMsg = error.response?.data || error.message;
        throw new Error(errorMsg);
      }
      throw error;
    }
  }

  const handleIniciarAnalise = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!isEnabled || !historicoFile?.file || !ementaFile?.file) return;
  
    try {
      setUploadError(null);
      setIsUploading(true);
  
      const result = await uploadArquivos(historicoFile.file, ementaFile.file);
      console.log("Resposta do servidor:", result);
      setIsModalOpen(true);
    } catch (err: any) {
      console.error("Erro no upload:", err);
      setUploadError(err?.message ?? "Erro ao enviar os arquivos");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-12 pb-6">
      <PageHeader 
        title="Novo Aproveitamento" 
        description="Aqui você pode enviar o histórico acadêmico do aluno para iniciar a análise automática de aproveitamento." 
      />
      
      <form 
        onSubmit={handleIniciarAnalise}
        encType="multipart/form-data"
        className="space-y-6 bg-primary-50 p-4 sm:p-6 md:p-8 rounded-lg"
      >
        <div>
          <h3 className="text-base font-medium text-primary-600 mb-1">
            Anexe os documentos do IES de origem do aluno
          </h3>
          <p className="text-sm text-primary-300! flex items-start sm:items-center gap-2">
            <IoAlertCircleOutline size={16} className="text-primary-300! mt-0.5 sm:mt-0" />
            Se o arquivo estiver com má qualidade de digitalização a análise poderá ser imprecisa
          </p>
        </div>

        {uploadError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {uploadError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <Upload.Root>
              {historicoFile ? (
                <div className="w-full rounded-lg p-4">
                  <div className="flex flex-col items-center mb-4 py-4 bg-primary-200 rounded">
                    <div className="w-16 h-16rounded flex items-center justify-center mb-2">
                      <FileText className="w-8 h-8 text-primary-600" />
                    </div>
                    <span className="text-xs text-primary-600 font-medium">PDF</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Check className="w-4 h-4 text-primary-500 shrink-0" />
                      <span className="text-xs text-primary-500 font-medium">Completo</span>
                    </div>
                    <Trash2 
                      className="w-4 h-4 text-primary-300 hover:text-secondary-red cursor-pointer"
                      onClick={() => handleDelete('historico')}
                    />
                  </div>
                  
                  <div className="text-sm text-primary-600 truncate">
                    {historicoFile.file.name} {formatFileSize(historicoFile.file.size)}
                  </div>
                  
                  {!historicoFile.completed && (
                    <div className="mt-3">
                      <Upload.Progress value={historicoFile.progress} />
                      <div className="text-xs text-primary-300 mt-1 text-center">
                        {historicoFile.progress}%
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <IoCloudUploadOutline size={48} className="text-primary-500" />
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
                    name="historico_pdf"
                    accept="application/pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;

                      if (!validateFileSize(file, MAX_HISTORICO_SIZE)) {
                        e.target.value = "";
                        return;
                      }

                      handleFileUpload(file, 'historico');
                    }}
                  />
                </>
              )}
            </Upload.Root>
          </div>

          <div>
            <Upload.Root>
              {ementaFile ? (
                <div className="w-full rounded-lg p-4">
                   <div className="flex flex-col items-center mb-4 py-4 bg-primary-200 rounded">
                    <div className="w-16 h-16rounded flex items-center justify-center mb-2">
                      <FileText className="w-8 h-8 text-primary-600" />
                    </div>
                    <span className="text-xs text-primary-600 font-medium">PDF</span>
                  </div>
                  
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Check className="w-4 h-4 text-primary-500 shrink-0" />
                      <span className="text-xs text-primary-500 font-medium">Completo</span>
                    </div>
                    <Trash2 
                      className="w-4 h-4 text-primary-300 hover:text-secondary-red cursor-pointer"
                      onClick={() => handleDelete('ementa')}
                    />
                  </div>
                  
                  <div className="text-sm text-primary-600 truncate">
                    {ementaFile.file.name} {formatFileSize(ementaFile.file.size)}
                  </div>
                  
                  {!ementaFile.completed && (
                    <div className="mt-3">
                      <Upload.Progress value={ementaFile.progress} />
                      <div className="text-xs text-primary-300 mt-1 text-center">
                        {ementaFile.progress}%
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <IoCloudUploadOutline size={48} className="text-primary-500" />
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
                    name="ementa_pdf"
                    accept="application/pdf"
                      onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;

                      if (!validateFileSize(file, MAX_EMENTA_SIZE)) {
                        e.target.value = "";
                        return;
                      }

                      handleFileUpload(file, 'ementa');
                    }}
                  />
                </>
              )}
            </Upload.Root>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div>
            <label className="block text-sm font-medium text-[var(--color-primary-600)] mb-2">
              Selecione o curso em que o aluno deseja ingressar
            </label>
            <Select 
              value={cursoSelecionado} 
              onValueChange={setCursoSelecionado}
              disabled={loadingCursos}
            >
              <SelectTrigger>
                <SelectValue placeholder={loadingCursos ? "Carregando..." : "Selecione"} />
              </SelectTrigger>
              <SelectContent>
                {cursosData.map((cursoData) => (
                  <SelectItem 
                    key={cursoData.CURSO} 
                    value={cursoData.CURSO}
                  >
                    {cursoData.CURSO}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--color-primary-600)] mb-2">
              Selecione uma grade do curso para realizar a análise
            </label>
            <Select 
              value={gradeSelecionada} 
              onValueChange={setGradeSelecionada}
              disabled={!cursoSelecionado || gradesDisponiveis.length === 0}
            >
              <SelectTrigger>
                <SelectValue 
                  placeholder={
                    !cursoSelecionado 
                      ? "Selecione um curso primeiro" 
                      : gradesDisponiveis.length === 0
                      ? "Nenhuma grade disponível"
                      : "Selecione"
                  } 
                />
              </SelectTrigger>
              <SelectContent>
                {gradesDisponiveis.map((grade) => (
                  <SelectItem 
                    key={grade} 
                    value={grade}
                  >
                    Grade {grade}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-center md:justify-end ">
          <button 
            type="submit"
            disabled={!isEnabled || isUploading}
            className="px-6 py-3 bg-primary-500 text-primary-50! hover:scale-102 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? "Enviando..." : "Iniciar análise"}
          </button>
        </div>
      </form>

      <ResultModal
        isModalOpen={isModalOpen}
        hasInfoTable={false}
        setIsModalOpen={setIsModalOpen}
        setHistoricoFile={setHistoricoFile}
        setEmentaFile={setEmentaFile}
        setCursoSelecionado={setCursoSelecionado}
        setGradeSelecionada={setGradeSelecionada}
      />
    </div>
  );
}