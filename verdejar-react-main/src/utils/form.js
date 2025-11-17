import grupos_comunitarios from "../assets/grupos-comunitarios.jpg";
import org_sociais from "../assets/image.png";
import residentes_urbanos from "../assets/residentes-urbanos.jpg";
import agricultores_familiares from "../assets/agricultores-familiares.jpg";
function resultMapper({ space, experience, perfil, peopleQuantity }) {
  if (perfil === "community") {
    return {
      title: "Hortas Comunitárias",
      img: grupos_comunitarios,
      alt: "Hortas comunitárias",
      text: `Você se encaixa em projetos de hortas comunitárias. Espaços compartilhados como praças, terrenos urbanos e escolas podem se transformar em ambientes de produção e convivência.`,
    };
  }

  if (perfil === "educational") {
    return {
      title: "Educadores e Organizações Sociais",
      img: org_sociais,
      alt: "Educadores e organizações sociais",
      text: `Seu perfil é ideal para fins educativos e sociais. Use a horta como recurso didático para ensinar sustentabilidade e alimentação saudável.`,
    };
  }

  if (
    space === "few" ||
    (space === "yes" && peopleQuantity === "1" && experience === "beginner") ||
    perfil === "consume"
  ) {
    return {
      title: "Residentes Urbanos",
      img: residentes_urbanos,
      alt: "Residentes urbanos",
      text: `Mesmo com pouco espaço, é possível cultivar em vasos, jardineiras e hortas verticais. Nossa plataforma ajuda com dicas práticas.`,
    };
  }

  if (
    perfil === "commercial" &&
    experience === "advanced" &&
    peopleQuantity === "6+"
  ) {
    return {
      title: "Agricultores Familiares",
      img: agricultores_familiares,
      alt: "Agricultores familiares",
      text: `Você pode otimizar a produção com planejamento, manejo de solo, sementes e acesso a mercados locais.`,
    };
  }

  return {
    title: "Agricultores Familiares",
    img: agricultores_familiares,
    alt: "Agricultores familiares",
    text: `Mesmo que esteja começando, seu perfil se alinha com o de produtores familiares. A plataforma oferece suporte para cultivo eficiente.`,
  };
}

export default resultMapper;

export const FormData = {
  pageTitle: "Descubra seu tipo de horta",
  questions: {
    region: {
      id: "region",
      question: "Qual a sua região?",
      options: ["Selecione...", "Norte", "Sul", "Sudeste", "Centro-oeste"],
    },
    peopleQuantity: {
      id: "peopleQuantity",
      question: "Quantas pessoas atuarão na horta?",
      options: ["Selecione...", "1", "2-5", "6+"],
    },
    space: {
      id: "space",
      question: "Você tem espaço disponível?",
      options: ["Selecione...", "Sim", "Não", "Pouco"],
    },
    experience: {
      id: "experience",
      question: "Qual o seu nível de experiência?",
      options: ["Selecione...", "Iniciante", "Intermediário", "Avançado"],
    },
    goal: {
      id: "goal",
      question: "Qual o intuito da sua horta?",
      options: [
        "Selecione...",
        "Comunitário",
        "Educacional",
        "Consumidor",
        "Comercial",
      ],
    },
  },
};
