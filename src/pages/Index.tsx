import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, Target, Eye, ShieldCheck, Calculator, FileText, TrendingUp, RefreshCw } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import logoMF from "@/assets/logo-mf.png";
import heroImage from "@/assets/hero-contabilidade.jpg";
import contabilidadeDesk from "@/assets/contabilidade-desk.jpg";
import recuperacaoTributos from "@/assets/recuperacao-tributos.jpg";
import bpoFinanceiro from "@/assets/bpo-financeiro.jpg";
import inssObras from "@/assets/inss-obras.jpg";
import contabilidadeCompleta from "@/assets/contabilidade-completa.jpg";

const Index = () => {
  const phoneNumber = "5565993133264";
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <nav className="container mx-auto flex h-20 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <img src={logoMF} alt="MF Consultoria e Gestão Contábil" className="h-12 w-auto" />
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#sobre" className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
              Sobre
            </a>
            <a href="#servicos" className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
              Serviços
            </a>
            <a href="#contato" className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
              Contato
            </a>
            <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Fale conosco
              </a>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative mt-20 overflow-hidden bg-gradient-to-br from-primary to-primary/80 py-24 text-primary-foreground md:py-32">
        <div className="absolute inset-0 opacity-10">
          <img src={heroImage} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              MF Consultoria e Gestão Contábil
            </h1>
            <h2 className="mb-8 text-xl font-light leading-relaxed md:text-2xl">
              Oferecemos soluções fiscais e financeiras especializadas, transformando a complexidade em economia, conformidade e eficiência para o seu negócio
            </h2>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button 
                asChild 
                size="lg" 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Solicitar orçamento
                </a>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline" 
                className="w-full border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 sm:w-auto"
              >
                <a href="#servicos">
                  Nossos serviços
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Sobre nós</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Referência em soluções contábeis e fiscais especializadas
            </p>
          </div>

          {/* Imagem destaque da seção Sobre */}
          <div className="mb-12 overflow-hidden rounded-2xl shadow-lg">
            <img 
              src={contabilidadeDesk} 
              alt="Ambiente de trabalho profissional de contabilidade" 
              className="h-[400px] w-full object-cover"
            />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-primary/10 transition-shadow hover:shadow-lg">
              <CardContent className="p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Missão</h3>
                <p className="text-muted-foreground">
                  Oferecer soluções fiscais e financeiras especializadas (recuperação de tributos e BPO), transformando a complexidade em economia, conformidade e eficiência para o cliente.
                </p>
              </CardContent>
            </Card>

            <Card className="border-secondary/10 transition-shadow hover:shadow-lg">
              <CardContent className="p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-secondary/10">
                  <Eye className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Visão</h3>
                <p className="text-muted-foreground">
                  Ser a referência nacional em recuperação de tributos e BPO financeiro, reconhecida pela excelência e pelos resultados financeiros expressivos gerados.
                </p>
              </CardContent>
            </Card>

            <Card className="border-accent/10 transition-shadow hover:shadow-lg">
              <CardContent className="p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10">
                  <ShieldCheck className="h-7 w-7 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Valores</h3>
                <p className="text-muted-foreground">
                  Segurança e conformidade legal. Garantimos excelência técnica, conformidade legal e segurança em todos os nossos serviços, protegendo o patrimônio do cliente.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="bg-muted/30 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Nossos serviços</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Soluções completas para gestão fiscal e financeira da sua empresa
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="overflow-hidden border-primary/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={recuperacaoTributos} 
                  alt="Recuperação de tributos" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <RefreshCw className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Recuperação de tributos</h3>
                <p className="text-sm text-muted-foreground">
                  Identificação e recuperação de valores pagos indevidamente, maximizando a economia tributária da sua empresa.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-secondary/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={bpoFinanceiro} 
                  alt="BPO financeiro" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">BPO financeiro</h3>
                <p className="text-sm text-muted-foreground">
                  Terceirização especializada de processos financeiros, otimizando recursos e garantindo eficiência operacional.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-accent/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={inssObras} 
                  alt="Redução de INSS de obras" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                    <Calculator className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Redução de INSS de obras</h3>
                <p className="text-sm text-muted-foreground">
                  Estratégias especializadas para redução legal de encargos previdenciários em obras de construção civil.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-primary/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={contabilidadeCompleta} 
                  alt="Contabilidade completa" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Contabilidade completa</h3>
                <p className="text-sm text-muted-foreground">
                  Assessoria contábil completa para todos os segmentos, com conformidade legal e gestão estratégica.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Entre em contato</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Estamos prontos para atender sua empresa
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="transition-shadow hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">Telefone</h3>
                      <a 
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer" 
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        (65) 99313-3264
                      </a>
                    </div>
                  </div>

                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                      <Mail className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">E-mail</h3>
                      <a 
                        href="mailto:mffocofiscal@gmail.com" 
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        mffocofiscal@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">Endereço</h3>
                      <p className="text-muted-foreground">
                        Rua Uirapuru, 5004
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="transition-shadow hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">Horário de atendimento</h3>
                      <p className="mb-1 text-muted-foreground">
                        Segunda a sexta-feira
                      </p>
                      <p className="mb-1 text-muted-foreground">
                        08:00 às 11:00
                      </p>
                      <p className="text-muted-foreground">
                        13:30 às 17:00
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 rounded-lg bg-primary/5 p-6">
                    <p className="mb-4 text-center font-medium text-foreground">
                      Pronto para otimizar sua gestão fiscal?
                    </p>
                    <Button 
                      asChild 
                      className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    >
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        Fale conosco no WhatsApp
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground">
                <strong>CNPJ:</strong> 61.156.412/0001-00 | <strong>Razão Social:</strong> MF Foco Fiscal e Contábil Ltda
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
