export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestedPlan?: string;
  timestamp: number;
}

export interface AssistantResponse {
  reply: string;
  suggestedPlan: string;
}

/**
 * Decoupled assistant service.
 * Replace the body of `sendAssistantMessage` with a real AI API call
 * (e.g. fetch('/api/chat', ...)) when the backend agent is ready.
 */
export async function sendAssistantMessage(
  prompt: string
): Promise<AssistantResponse> {
  // Simulate brief thinking delay for natural chat UX
  await new Promise((resolve) => setTimeout(resolve, 650));

  const normalized = prompt.toLowerCase();

  if (normalized.includes('bot') || normalized.includes('whatsapp') || normalized.includes('automatiz')) {
    return {
      suggestedPlan: 'Bot & Automatización IA 24/7',
      reply:
        'Perfecto. Podemos implementar un agente automático que responda consultas al instante, califique interesados y derive o cierre ventas las 24 horas. Nuestro asistente IA completo se conecta pronto acá; mientras tanto, dejame tu WhatsApp o email abajo y te armamos una propuesta en menos de 24 hs.',
    };
  }

  if (normalized.includes('ads') || normalized.includes('anuncio') || normalized.includes('publicidad') || normalized.includes('tráfico') || normalized.includes('trafico')) {
    return {
      suggestedPlan: 'Gestión de Anuncios & Performance (Google Ads)',
      reply:
        'Excelente punto de partida. Estructuramos campañas de Google Ads y tráfico pago enfocadas en captar demanda con intención real de compra, con métricas claras de retorno. Dejanos tu contacto abajo y evaluamos tu negocio para armar el plan.',
    };
  }

  if (normalized.includes('video') || normalized.includes('reel') || normalized.includes('creativo') || normalized.includes('contenido')) {
    return {
      suggestedPlan: 'Creación de Videos & Creativos',
      reply:
        'Buenísimo. Producimos piezas audiovisuales y videos cortos pensados específicamente para frenar el scroll y convertir en anuncios y redes. Dejanos tu WhatsApp o correo y te mostramos cómo lo aplicamos a tu rubro.',
    };
  }

  if (normalized.includes('sistema') || normalized.includes('web') || normalized.includes('app') || normalized.includes('tienda')) {
    return {
      suggestedPlan: 'Sistema a Medida',
      reply:
        'Genial. Diseñamos y programamos sistemas, tiendas y plataformas 100% a medida pensadas para convertir visitas en ventas y ordenar tu operación. Dejanos tu contacto abajo y coordinamos una llamada rápida.',
    };
  }

  return {
    suggestedPlan: 'Plan Integral por Comisión',
    reply:
      'Entendido. En Codiarg escalamos ventas combinando sistema a medida, bot 24/7, gestión de anuncios y creación de videos bajo un modelo alineado a resultados (por comisión) o por servicio puntual. Dejanos tu WhatsApp o email abajo y te escribimos en menos de 24 hs con un diagnóstico.',
  };
}

export async function submitLeadFromChat(payload: {
  prompt: string;
  suggestedPlan: string;
  contact: string;
  channel: 'WhatsApp' | 'Email';
}): Promise<boolean> {
  const response = await fetch(
    'https://formsubmit.co/ajax/jpmedinagomez1@gmail.com',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `Nueva consulta desde Chat Codiarg (${payload.suggestedPlan})`,
        _captcha: 'false',
        _template: 'table',
        'Plan / Interés': payload.suggestedPlan,
        'Canal Preferido': payload.channel,
        Contacto: payload.contact,
        'Mensaje del Cliente': payload.prompt,
      }),
    }
  );

  const result = await response.json();
  return response.ok && (result.success === 'true' || result.success === true);
}
