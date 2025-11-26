import { Mail, Phone, MapPin, Clock } from "lucide-react";
import logoMF from "@/assets/logo-mf.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-8 sm:py-10 md:py-12">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo e Descrição */}
          <div className="space-y-3 sm:space-y-4">
            <img src={logoMF} alt="MF Consultoria" className="h-10 w-auto sm:h-12" />
            <p className="text-xs text-muted-foreground sm:text-sm">
              Soluções especializadas em recuperação de tributos, BPO financeiro e contabilidade completa.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground sm:mb-4">Links rápidos</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a
                  href="#sobre"
                  className="text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                >
                  Sobre nós
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  className="text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground sm:mb-4">Contato</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
                <a
                  href="https://wa.me/5565993133264"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                >
                  (65) 99313-3264
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
                <a
                  href="mailto:mffocofiscal@gmail.com"
                  className="break-words text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                >
                  mffocofiscal@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
                <span className="text-xs text-muted-foreground sm:text-sm">
                  Rua Uirapuru, 5004
                </span>
              </li>
            </ul>
          </div>

          {/* Horário */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground sm:mb-4">Horário de atendimento</h3>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
              <div className="text-xs text-muted-foreground sm:text-sm">
                <p className="mb-1">Segunda a sexta-feira</p>
                <p className="mb-1">08:00 às 11:00</p>
                <p>13:30 às 17:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Linha divisória */}
        <div className="my-6 border-t border-border sm:my-8" />

        {/* Copyright e informações legais */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-muted-foreground sm:gap-4 sm:text-sm md:flex-row md:text-left">
          <p>
            © {currentYear} MF Consultoria e Gestão Contábil. Todos os direitos reservados.
          </p>
          <p className="text-xs">
            CNPJ: 61.156.412/0001-00 <span className="hidden sm:inline">|</span>
            <span className="block sm:inline"> MF Foco Fiscal e Contábil Ltda</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
