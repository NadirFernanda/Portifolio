import type { Language } from "@/i18n/translations";

export const testimonialCopy: Record<Language, {
  label: string;
  title: string;
  description: string;
  noItems: string;
  formTitle: string;
  moderationLink: string;
  name: string;
  email: string;
  emailHint: string;
  role: string;
  company: string;
  message: string;
  consent: string;
  submit: string;
  submitting: string;
  success: string;
  error: string;
}> = {
  en: {
    label: "Testimonials",
    title: "From people I've worked with",
    description: "Every testimonial is reviewed before it appears here.",
    noItems: "No testimonials published yet. You can be the first to share your experience.",
    formTitle: "Share your experience",
    moderationLink: "Moderation login",
    name: "Name",
    email: "Email",
    emailHint: "Your email is used only for review and is never published.",
    role: "Role (optional)",
    company: "Organization (optional)",
    message: "Your testimonial",
    consent: "I agree to publish my name, role, organization and testimonial if it is approved.",
    submit: "Send testimonial",
    submitting: "Sending...",
    success: "Thank you. Your testimonial was received and is awaiting review.",
    error: "We couldn't save your testimonial. Please try again.",
  },
  pt: {
    label: "Testemunhos",
    title: "De quem trabalhou comigo",
    description: "Todos os testemunhos são revistos antes de serem publicados.",
    noItems: "Ainda não há testemunhos publicados. Pode ser a primeira pessoa a partilhar a sua experiência.",
    formTitle: "Partilhe a sua experiência",
    moderationLink: "Aceder à moderação",
    name: "Nome",
    email: "Email",
    emailHint: "O email serve apenas para a revisão e nunca será publicado.",
    role: "Cargo (opcional)",
    company: "Organização (opcional)",
    message: "O seu testemunho",
    consent: "Autorizo a publicação do meu nome, cargo, organização e testemunho caso seja aprovado.",
    submit: "Enviar testemunho",
    submitting: "A enviar...",
    success: "Obrigada. O testemunho foi recebido e aguarda revisão.",
    error: "Não foi possível guardar o testemunho. Volte a tentar.",
  },
  fr: {
    label: "Témoignages",
    title: "De celles et ceux qui ont travaillé avec moi",
    description: "Chaque témoignage est examiné avant sa publication.",
    noItems: "Aucun témoignage publié pour le moment. Vous pouvez être la première personne à partager votre expérience.",
    formTitle: "Partagez votre expérience",
    moderationLink: "Accéder à la modération",
    name: "Nom",
    email: "Email",
    emailHint: "Votre email sert uniquement à la vérification et n'est jamais publié.",
    role: "Fonction (facultatif)",
    company: "Organisation (facultatif)",
    message: "Votre témoignage",
    consent: "J'accepte la publication de mon nom, de ma fonction, de mon organisation et de mon témoignage s'il est approuvé.",
    submit: "Envoyer le témoignage",
    submitting: "Envoi en cours...",
    success: "Merci. Votre témoignage a été reçu et attend une vérification.",
    error: "Impossible d'enregistrer votre témoignage. Veuillez réessayer.",
  },
};
