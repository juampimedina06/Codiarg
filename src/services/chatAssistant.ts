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

  if (normalized.includes('e-commerce') || normalized.includes('ecommerce') || normalized.includes('tienda online')) {
    return {
      suggestedPlan: 'Plan Escala E-commerce',
      reply:
        'Excelente rubro. Para E-commerce combinamos tienda optimizada para conversión, bot 24/7 que recupera carritos y cierra ventas por WhatsApp, anuncios y videos creativos orientados a ROAS. Dejanos tu WhatsApp o email abajo y te armamos un diagnóstico a medida en menos de 24 hs.',
    };
  }

  if (normalized.includes('inmobiliaria') || normalized.includes('desarrolladora') || normalized.includes('propiedad')) {
    return {
      suggestedPlan: 'Plan Captación Inmobiliaria',
      reply:
        'Gran oportunidad. Para inmobiliarias y desarrolladoras implementamos campañas de Google Ads con intención real, videos que destacan propiedades y un bot IA 24/7 que califica interesados y agenda visitas automáticamente. Dejanos tu contacto abajo y lo vemos juntos.',
    };
  }

  if (normalized.includes('clínica') || normalized.includes('clinica') || normalized.includes('estética') || normalized.includes('estetica') || normalized.includes('salud')) {
    return {
      suggestedPlan: 'Plan Turnos & Pacientes',
      reply:
        'Perfecto. En salud y estética armamos campañas enfocadas en tratamientos rentables, videos que generan confianza y un sistema/bot 24/7 que responde dudas y agenda turnos sin perder consultas. Dejanos tu WhatsApp o email abajo y te escribimos hoy mismo.',
    };
  }

  if (normalized.includes('gastronomía') || normalized.includes('gastronomia') || normalized.includes('delivery') || normalized.includes('restaurante')) {
    return {
      suggestedPlan: 'Plan Pedidos Directos Gastronomía',
      reply:
        'Buenísimo. Para gastronomía y delivery creamos tu canal de pedidos propios sin comisiones abusivas, bot automático de toma de pedidos por WhatsApp y videos/anuncios geolocalizados para llenar tus horarios clave. Dejanos tu contacto abajo y te mostramos cómo aplicarlo.',
    };
  }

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
