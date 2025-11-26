import { Mail, Phone, MapPin, Clock } from "lucide-react";
import logoMF from "@/assets/logo-mf.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <img src={logoMF} alt="MF Consultoria" className="h-12 w-auto" />
            <p className="text-sm text-muted-foreground">
              Soluções especializadas em recuperação de tributos, BPO financeiro e contabilidade completa.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Links rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#sobre"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Sobre nós
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href="https://wa.me/5565993133264"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  (65) 99313-3264
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href="mailto:mffocofiscal@gmail.com"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  mffocofiscal@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Rua Uirapuru, 5004
                </span>
              </li>
            </ul>
          </div>

          {/* Horário */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Horário de atendimento</h3>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div className="text-sm text-muted-foreground">
                <p className="mb-1">Segunda a sexta-feira</p>
                <p className="mb-1">08:00 às 11:00</p>
                <p>13:30 às 17:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Linha divisória */}
        <div className="my-8 border-t border-border" />

        {/* Copyright e informações legais */}
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <p>
            © {currentYear} MF Consultoria e Gestão Contábil. Todos os direitos reservados.
          </p>
          <p className="text-xs">
            CNPJ: 61.156.412/0001-00 | MF Foco Fiscal e Contábil Ltda
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
