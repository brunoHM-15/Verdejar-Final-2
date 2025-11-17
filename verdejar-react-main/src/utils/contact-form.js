const ContactFormInformation = {
  title: "Fale Conosco",
  description: "Entre em contato conosco preenchendo o formulário abaixo.",
  email: "contato@projetoverdejar.com",
  phone: "(11) 1234-5678",
  address: "Rua Flores, 123, São Paulo - SP",
  inputs: {
    name: {
      label: "Nome completo",
      placeholder: "Insira seu nome completo",
      helpText: "Insira seu nome e sobrenome",
    },
    email: {
      label: "E-mail",
      placeholder: "Insira seu e-mail",
      helpText: "Insira um e-mail válido",
    },
    telefone: {
      label: "Telefone",
      placeholder: "Insira seu telefone",
      helpText: "Insira um telefone válido",
    },
    motivo: {
      label: "Motivo",
      placeholder: "Selecione o motivo do contato",
      helpText: "Selecione o motivo do contato",
      options: [
        "Reclamação ou feedback",
        "Assistência de serviço contratado",
        "Dúvidas sobre os serviços oferecidos",
      ],
    },
    mensagem: {
      label: "Mensagem",
      placeholder: "Insira sua mensagem",
      helpText: "Insira sua mensagem",
    },
  },
  final_message: {
    title: "Obrigado pelo seu contato",
    description:
      "Sua mensagem foi recebida com sucesso. Entraremos em contato em breve.",
  },
};

export default ContactFormInformation;
