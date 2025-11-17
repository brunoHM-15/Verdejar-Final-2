import grupos_comunitarios from "../assets/grupos-comunitarios.jpg";
import org_sociais from "../assets/image.png";
import residentes_urbanos from "../assets/residentes-urbanos.jpg";
import agricultores_familiares from "../assets/agricultores-familiares.jpg";

const MainAudienceInformation = {
  page_title: "Público-Alvo",
  target_audiences: {
    community: {
      title: "Grupos Comunitários",
      description: "Projetos de hortas comunitárias em espaços compartilhados.",
      content:
        "A ferramenta os ajudará a planejar cultivos, conectar-se com outros produtores locais e organizar trocas ou vendas de produtos.",
      image: grupos_comunitarios,
      alt: "Grupos comunitários",
    },
    educational: {
      title: "Educadores e Organizações Sociais",
      description: "Uso da horta como recurso didático em escolas e ONGs.",
      content:
        "Você poderá usar a plataforma como um recurso didático para ensinar práticas de cultivo e engajar comunidades em projetos de segurança alimentar.",
      image: org_sociais,
      alt: "Educadores e organizações sociais",
    },
    urban_residents: {
      title: "Residentes Urbanos",
      description: "Cultivo de alimentos em espaços reduzidos.",
      content:
        "Você encontrará orientações práticas para selecionar plantas adequadas e aproveitar ao máximo seus recursos, incluindo dicas de reaproveitamento de resíduos orgânicos.",
      image: residentes_urbanos,
      alt: "Residentes urbanos",
    },
    family_farmers: {
      title: "Agricultores Familiares",
      description: "Otimização da produção com ferramentas de planejamento.",
      content:
        "A plataforma oferecerá informações sobre sementes resistentes e acesso a mercados locais, ampliando sua visibilidade e autonomia.",
      image: agricultores_familiares,
      alt: "Agricultores familiares",
    },
  },
  perfil_button: {
    title: "Ver Perfil",
  },
};
export default MainAudienceInformation;
