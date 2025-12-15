"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogDescription,
} from "../ui/Dialog";
import { FileText, FilePlus, Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/Button";

interface InfoData {
  nome: string;
  curso: string;
  disciplinas: number;
  solicitacao: Date;
  conferencia: Date;
}

interface ResultModalProps {
  isModalOpen: boolean;
  type?: "success" | "error";
  hasInfoTable: boolean;
  infoData?: InfoData;

  setIsModalOpen: (value: boolean) => void;
  setHistoricoFile?: (value: any) => void;
  setEmentaFile?: (value: any) => void;
  setCursoSelecionado?: (value: string) => void;
  setGradeSelecionada?: (value: string) => void;
}

export default function ResultModal({
  isModalOpen,
  type = "success",
  hasInfoTable = false,
  infoData,
  setIsModalOpen,
  setHistoricoFile,
  setEmentaFile,
  setCursoSelecionado,
  setGradeSelecionada,
}: ResultModalProps) {
  const router = useRouter();

    const isError = type === "error";

const formattedDataSolicitacao = (infoData?.solicitacao.toString() === 'Invalid Date') 
    ? infoData?.solicitacao // Fallback para o valor original se for inválido
    : infoData?.solicitacao.toLocaleDateString('pt-BR');

const formattedDataConferencia = (infoData?.conferencia.toString() === 'Invalid Date') 
    ? infoData?.conferencia // Fallback para o valor original se for inválido
    : infoData?.conferencia.toLocaleDateString('pt-BR');
  return (
    
    <Dialog 
    open={isModalOpen} 
    onOpenChange={(open) => {setIsModalOpen(open); if (!open) {router.push("/aproveitamentos");}
    }}>
      <DialogContent className="w-5/6 max-w-5/6 md:w-auto md:max-w-2/4  [&>button>*]:w-8! [&>button>*]:h-8!">
        <DialogHeader className="flex flex-col items-center text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-primary-500 flex items-center justify-center">
            {(type == "success") ? 
            <Check className="w-10 h-10 text-white" strokeWidth={3} />
            : <X className="w-10 h-10 text-white" strokeWidth={3} />
            }
          </div>

          <DialogTitle className="text-2xl font-semibold text-primary-600!">
            {isError
              ? "Ocorreu um erro no envio"
              : hasInfoTable
              ? "Aproveitamento cadastrado com sucesso!"
              : "Documento enviado com sucesso!"}
          </DialogTitle>

          <DialogDescription className="text-base text-center text-primary-300!">
            {isError
              ? "Não foi possível processar sua solicitação. Tente novamente mais tarde."
              : hasInfoTable
              ? "Os aproveitamentos finalizados podem ser consultados no histórico."
              : 'A análise automática está sendo processada. Você poderá acompanhar o resultado na seção "Aproveitamentos".'}
             </DialogDescription>
        </DialogHeader>

        {hasInfoTable && infoData && (
          <div className="mt-4 text-sm text-left w-full">
            <div className="px-4 py-3 border-b border-primary-100 flex justify-between">
              <span className="font-medium text-primary-300">Nome:</span>
              <span className="text-primary-600">{infoData.nome}</span>
            </div>
            <div className="px-4 py-3 border-b border-primary-100 flex justify-between">
              <span className="font-medium text-primary-300">Curso:</span>
              <span className="text-primary-600">{infoData.curso}</span>
            </div>
            <div className="px-4 py-3 border-b border-primary-100 flex justify-between">
              <span className="font-medium text-primary-300">
                Disciplinas aproveitadas:
              </span>
              <span className="text-primary-600">{infoData.disciplinas}</span>
            </div>
            <div className="px-4 py-3 border-b border-primary-100 flex justify-between">
              <span className="font-medium text-primary-300">
                Data da solicitação:
              </span>
              <span className="text-primary-600">{formattedDataSolicitacao?.toString()}</span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="font-medium text-primary-300">
                Data da conferência:
              </span>
              <span className="text-primary-600">{formattedDataConferencia?.toString()}</span>
            </div>
          </div>
        )}
        {!hasInfoTable ? 
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            onClick={() => {
              setIsModalOpen(false);
              router.push(`/aproveitamentos`);
            }}
            className="flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-sm bg-primary-200 text-primary-300! hover:opacity-90 hover:text-color-primary-50! transition-all duration-150 cursor-pointer w-full"
          >
            <FileText size={18} />
            Aproveitamentos
          </button>

          <button
            onClick={() => {
              setIsModalOpen(false);
                setHistoricoFile?.(null);
                setEmentaFile?.(null);
                setCursoSelecionado?.("");
                setGradeSelecionada?.("");
                router.push("/novoAproveitamento");
            }}
            className="flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-sm text-nowrap bg-primary-500 text-primary-50! hover:opacity-90 transition-all duration-150 cursor-pointer w-full"
          >
            <FilePlus size={18}/>
            Novo aproveitamento
          </button>
        </div>
        : 
          <Button 
          label="Baixar relatório"
          size="sm" 
          icon 
          buttonIcon="download" 
          type="primary"
          onClick={() => console.log("Baixar relatório")}
          >
          </Button>
        }
      </DialogContent>
    </Dialog>
  );
}

