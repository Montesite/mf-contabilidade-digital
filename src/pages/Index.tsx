import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Mail, Phone, MapPin, Clock, Target, Eye, ShieldCheck, Calculator, FileText, TrendingUp, RefreshCw, Menu } from "lucide-react";
import { useState } from "react";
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const phoneNumber = "5565993133264";
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <nav className="container mx-auto flex h-16 items-center justify-between px-4 sm:h-20">
          <div className="flex items-center gap-2 sm:gap-3">
            <img src={logoMF} alt="MF Consultoria e Gestão Contábil" className="h-10 w-auto sm:h-12" />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden items-center gap-6 lg:flex">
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

          {/* Mobile Menu */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="flex flex-col gap-6 pt-8">
                <a 
                  href="#sobre" 
                  onClick={closeMenu}
                  className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                >
                  Sobre
                </a>
                <a 
                  href="#servicos" 
                  onClick={closeMenu}
                  className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                >
                  Serviços
                </a>
                <a 
                  href="#contato" 
                  onClick={closeMenu}
                  className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                >
                  Contato
                </a>
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                    Fale conosco
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative mt-16 overflow-hidden bg-gradient-to-br from-primary to-primary/80 py-20 text-primary-foreground sm:mt-20 sm:py-28 md:py-36 lg:py-44 xl:py-52">
        <div className="absolute inset-0 opacity-10">
          <img src={heroImage} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-3xl font-bold tracking-tight sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
              MF Consultoria e Gestão Contábil
            </h1>
            <h2 className="mb-6 text-base font-light leading-relaxed sm:mb-8 sm:text-lg md:text-xl lg:text-2xl">
              Oferecemos soluções fiscais e financeiras especializadas, transformando a complexidade em economia, conformidade e eficiência para o seu negócio
            </h2>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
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
      <section id="sobre" className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center sm:mb-10 md:mb-12">
            <h2 className="mb-3 text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl">Sobre nós</h2>
            <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
              Referência em soluções contábeis e fiscais especializadas
            </p>
          </div>

          {/* Imagem destaque da seção Sobre */}
          <div className="mb-8 overflow-hidden rounded-xl shadow-lg sm:mb-10 sm:rounded-2xl md:mb-12">
            <img 
              src={contabilidadeDesk} 
              alt="Ambiente de trabalho profissional de contabilidade" 
              className="h-[250px] w-full object-cover sm:h-[300px] md:h-[350px] lg:h-[400px]"
            />
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-primary/10 transition-shadow hover:shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 sm:mb-4 sm:h-14 sm:w-14">
                  <Target className="h-6 w-6 text-primary sm:h-7 sm:w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:mb-3 sm:text-xl">Missão</h3>
                <p className="text-sm text-muted-foreground sm:text-base">
                  Oferecer soluções fiscais e financeiras especializadas (recuperação de tributos e BPO), transformando a complexidade em economia, conformidade e eficiência para o cliente.
                </p>
              </CardContent>
            </Card>

            <Card className="border-secondary/10 transition-shadow hover:shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 sm:mb-4 sm:h-14 sm:w-14">
                  <Eye className="h-6 w-6 text-secondary sm:h-7 sm:w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:mb-3 sm:text-xl">Visão</h3>
                <p className="text-sm text-muted-foreground sm:text-base">
                  Ser a referência nacional em recuperação de tributos e BPO financeiro, reconhecida pela excelência e pelos resultados financeiros expressivos gerados.
                </p>
              </CardContent>
            </Card>

            <Card className="border-accent/10 transition-shadow hover:shadow-lg md:col-span-2 lg:col-span-1">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 sm:mb-4 sm:h-14 sm:w-14">
                  <ShieldCheck className="h-6 w-6 text-accent sm:h-7 sm:w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:mb-3 sm:text-xl">Valores</h3>
                <p className="text-sm text-muted-foreground sm:text-base">
                  Segurança e conformidade legal. Garantimos excelência técnica, conformidade legal e segurança em todos os nossos serviços, protegendo o patrimônio do cliente.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="bg-muted/30 py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center sm:mb-12 md:mb-16">
            <h2 className="mb-3 text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl">Nossos serviços</h2>
            <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
              Soluções completas para gestão fiscal e financeira da sua empresa
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="overflow-hidden border-primary/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-40 overflow-hidden sm:h-44 md:h-48">
                <img 
                  src={recuperacaoTributos} 
                  alt="Recuperação de tributos" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-5 text-center sm:p-6">
                <div className="mb-3 flex justify-center sm:mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 sm:h-12 sm:w-12">
                    <RefreshCw className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:mb-3 sm:text-xl">Recuperação de tributos</h3>
                <p className="text-sm text-muted-foreground">
                  Identificação e recuperação de valores pagos indevidamente, maximizando a economia tributária da sua empresa.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-secondary/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-40 overflow-hidden sm:h-44 md:h-48">
                <img 
                  src={bpoFinanceiro} 
                  alt="BPO financeiro" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-5 text-center sm:p-6">
                <div className="mb-3 flex justify-center sm:mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 sm:h-12 sm:w-12">
                    <TrendingUp className="h-5 w-5 text-secondary sm:h-6 sm:w-6" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:mb-3 sm:text-xl">BPO financeiro</h3>
                <p className="text-sm text-muted-foreground">
                  Terceirização especializada de processos financeiros, otimizando recursos e garantindo eficiência operacional.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-accent/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-40 overflow-hidden sm:h-44 md:h-48">
                <img 
                  src={inssObras} 
                  alt="Redução de INSS de obras" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-5 text-center sm:p-6">
                <div className="mb-3 flex justify-center sm:mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 sm:h-12 sm:w-12">
                    <Calculator className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:mb-3 sm:text-xl">Redução de INSS de obras</h3>
                <p className="text-sm text-muted-foreground">
                  Estratégias especializadas para redução legal de encargos previdenciários em obras de construção civil.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-primary/10 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="h-40 overflow-hidden sm:h-44 md:h-48">
                <img 
                  src={contabilidadeCompleta} 
                  alt="Contabilidade completa" 
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-5 text-center sm:p-6">
                <div className="mb-3 flex justify-center sm:mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 sm:h-12 sm:w-12">
                    <FileText className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:mb-3 sm:text-xl">Contabilidade completa</h3>
                <p className="text-sm text-muted-foreground">
                  Assessoria contábil completa para todos os segmentos, com conformidade legal e gestão estratégica.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-12 sm:py-16 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center sm:mb-12 md:mb-16">
            <h2 className="mb-3 text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl">Entre em contato</h2>
            <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
              Estamos prontos para atender sua empresa
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
              <Card className="transition-shadow hover:shadow-lg">
                <CardContent className="p-5 sm:p-6 md:p-8">
                  <div className="mb-5 flex items-start gap-3 sm:mb-6 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:h-12 sm:w-12">
                      <Phone className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-semibold text-foreground sm:mb-2 sm:text-lg">Telefone</h3>
                      <a 
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer" 
                        className="text-sm text-muted-foreground transition-colors hover:text-primary sm:text-base"
                      >
                        (65) 99313-3264
                      </a>
                    </div>
                  </div>

                  <div className="mb-5 flex items-start gap-3 sm:mb-6 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10 sm:h-12 sm:w-12">
                      <Mail className="h-5 w-5 text-secondary sm:h-6 sm:w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1 text-base font-semibold text-foreground sm:mb-2 sm:text-lg">E-mail</h3>
                      <a 
                        href="mailto:mffocofiscal@gmail.com" 
                        className="block break-words text-sm text-muted-foreground transition-colors hover:text-primary sm:text-base"
                      >
                        mffocofiscal@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 sm:h-12 sm:w-12">
                      <MapPin className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-semibold text-foreground sm:mb-2 sm:text-lg">Endereço</h3>
                      <p className="text-sm text-muted-foreground sm:text-base">
                        Rua Uirapuru, 5004
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="transition-shadow hover:shadow-lg">
                <CardContent className="p-5 sm:p-6 md:p-8">
                  <div className="mb-5 flex items-start gap-3 sm:mb-6 sm:gap-4 md:mb-8">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:h-12 sm:w-12">
                      <Clock className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-semibold text-foreground sm:mb-2 sm:text-lg">Horário de atendimento</h3>
                      <p className="mb-1 text-sm text-muted-foreground sm:text-base">
                        Segunda a sexta-feira
                      </p>
                      <p className="mb-1 text-sm text-muted-foreground sm:text-base">
                        08:00 às 11:00
                      </p>
                      <p className="text-sm text-muted-foreground sm:text-base">
                        13:30 às 17:00
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-lg bg-primary/5 p-4 sm:mt-8 sm:p-6">
                    <p className="mb-3 text-center text-sm font-medium text-foreground sm:mb-4 sm:text-base">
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

            <div className="mt-6 text-center sm:mt-8">
              <p className="text-xs text-muted-foreground sm:text-sm">
                <strong>CNPJ:</strong> 61.156.412/0001-00 <span className="hidden sm:inline">|</span>
                <span className="block sm:inline"> <strong>Razão Social:</strong> MF Foco Fiscal e Contábil Ltda</span>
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
