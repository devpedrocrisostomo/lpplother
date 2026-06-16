import {
  BadgeCheck,
  Boxes,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  Star,
  Wrench
} from "lucide-react";

export const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Produtos", href: "#produtos" },
  { label: "Servicos", href: "#servicos" },
  { label: "Clientes", href: "#clientes" },
  { label: "Contato", href: "#contato" }
];

export const whatsappUrl =
  "https://wa.me/5585982025812?text=Ola%2C%20quero%20solicitar%20um%20orcamento%20com%20a%20Plot%20Ther.";

export const stats = [
  { value: "Mimaki", label: "distribuidor oficial no Ceara e Piaui" },
  { value: "2 lojas", label: "Teresina-PI e Fortaleza-CE" },
  { value: "360", label: "equipamentos, tintas, pecas e assistencia" }
];

export const differentials = [
  {
    icon: ShieldCheck,
    title: "Distribuicao oficial Mimaki",
    text: "Atendimento oficial para empresas do Ceara e Piaui que buscam equipamentos, tintas e pecas Mimaki."
  },
  {
    icon: BadgeCheck,
    title: "Venda consultiva",
    text: "Indicacao de equipamentos e suprimentos conforme demanda, volume de producao e tecnologia de impressao."
  },
  {
    icon: Star,
    title: "Assistencia tecnica",
    text: "Suporte especializado para diagnostico, manutencao e continuidade da operacao."
  }
];

export const services = [
  {
    icon: Wrench,
    title: "Assistencia Tecnica",
    text: "Manutencao preventiva e corretiva para equipamentos Mimaki e operacoes de impressao digital."
  },
  {
    icon: Printer,
    title: "Venda de Equipamentos",
    text: "Distribuicao oficial Mimaki para ampliar produtividade, qualidade e performance da sua grafica."
  },
  {
    icon: Headphones,
    title: "Suporte Especializado",
    text: "Orientacao tecnica para compra, instalacao, uso, ajustes e reposicao de insumos."
  },
  {
    icon: Boxes,
    title: "Tintas, Pecas e Consumiveis",
    text: "Tintas Mimaki, liquidos de limpeza, cartuchos, pecas e consumiveis com atendimento comercial."
  }
];

export const products = [
  {
    icon: "OFICIAL",
    title: "Revendedor oficial Mimaki",
    text: "Equipamentos Mimaki para empresas que precisam de produtividade e resultado profissional.",
    image: "/images/real/plotther-real-10.jpeg"
  },
  {
    icon: "PRINT",
    title: "Impressoras Mimaki",
    text: "Solucoes de impressao digital para comunicacao visual, graficas e producao em grandes formatos.",
    image: "/images/real/plotther-real-02.jpeg"
  },
  {
    icon: "TINTAS",
    title: "Tintas Mimaki",
    text: "Linhas BS3, SB54, SB411, CS100, CS250, LUS, LH e LF para diferentes tecnologias.",
    image: "/images/real/plotther-real-23.jpeg"
  },
  {
    icon: "UV",
    title: "Liquidos de limpeza",
    text: "Reposicao para limpeza UV, solvente e sublimacao com pronta entrega conforme disponibilidade.",
    image: "/images/real/plotther-real-04.jpeg"
  },
  {
    icon: "CART",
    title: "Cartuchos e consumiveis",
    text: "Cartuchos, pecas e suprimentos para reposicao rapida e continuidade operacional.",
    image: "/images/real/plotther-real-07.jpeg"
  },
  {
    icon: "PI/CE",
    title: "Atendimento regional",
    text: "Matriz em Teresina e filial em Fortaleza para atender Piaui e Ceara.",
    image: "/images/real/plotther-real-09.jpeg"
  }
];

export const clients = [
  "Comunicacao Visual",
  "Graficas Rapidas",
  "Studios de Impressao",
  "Sinalizacao",
  "Envelopamento",
  "Industria Criativa"
];

export const testimonials = [
  {
    name: "Cliente Plot Ther",
    role: "Comunicacao visual",
    quote:
      "Atendimento tecnico, direto e com orientacao clara para manter a producao ativa."
  },
  {
    name: "Cliente Plot Ther",
    role: "Grafica digital",
    quote:
      "A equipe indicou equipamentos, tintas e pecas compativeis com nossa demanda de producao."
  },
  {
    name: "Cliente Plot Ther",
    role: "Operacao de impressao",
    quote:
      "A facilidade de contato e a assistencia especializada fizeram diferenca no dia a dia."
  }
];

export const contacts = [
  { icon: MessageCircle, label: "WhatsApp principal", value: "(85) 98202-5812", href: whatsappUrl },
  { icon: Phone, label: "Fortaleza-CE", value: "(85) 2010-0741 / (85) 98202-5812", href: "tel:+558520100741" },
  { icon: Phone, label: "Teresina-PI", value: "(86) 3305-1916 / (85) 99635-2718", href: "tel:+558633051916" },
  { icon: Mail, label: "E-mail", value: "comercial@plotther.com.br", href: "mailto:comercial@plotther.com.br" }
];

export const offices = [
  {
    title: "Matriz Teresina-PI",
    address: "Av. Sao Raimundo, 483 - Picarra, Teresina-PI",
    phones: "(86) 3305-1916 / (85) 99635-2718",
    mapQuery: "Av Sao Raimundo 483 Picarra Teresina PI"
  },
  {
    title: "Filial Fortaleza-CE",
    address: "Av. Dr. Silas Munguba, 3530 - Itaperi, lojas 11 e 12, Fortaleza-CE",
    phones: "(85) 2010-0741 / (85) 98202-5812",
    mapQuery: "Av Doutor Silas Munguba 3530 Itaperi Fortaleza CE"
  }
];
