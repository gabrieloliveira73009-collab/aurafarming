const MESSAGES = {
  pt: {
    treinos: "Treinos",
    nutric: "Nutrição",
    progresso: "Progresso",
    sugestoes: "Sugestões",
    aplicarPlano: "Aplicar Plano",
    planos: "Planos Prontos",
    meusTreinos: "Meus Treinos",
    simularPlano: "Aplicar Plano Iniciante",
    registrar: "Registrar",
    calcular: "Calcular",
    selecionarPlano: "Você selecionou o plano:"
  },
  en: {
    treinos: "Workouts",
    nutric: "Nutrition",
    progresso: "Progress",
    sugestoes: "Hints",
    aplicarPlano: "Apply Plan",
    planos: "Ready Plans",
    meusTreinos: "My Workouts",
    simularPlano: "Apply Starter Plan",
    registrar: "Record",
    calcular: "Calculate",
    selecionarPlano: "You selected the plan:"
  }
};

export function detectLang(){
  try {
    const nav = navigator.language || navigator.userLanguage || "pt-BR";
    if(nav.toLowerCase().startsWith("en")) return "en";
    if(nav.toLowerCase().startsWith("pt")) return "pt";
    return "en";
  } catch { return "pt"; }
}

export function t(lang, key){
  return (MESSAGES[lang] && MESSAGES[lang][key]) || MESSAGES['pt'][key] || key;
}
