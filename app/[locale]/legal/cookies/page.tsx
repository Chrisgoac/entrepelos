import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';

export default async function Cookies({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const es = locale === 'es';

  return (
    <LegalPage title={es ? 'Política de cookies' : 'Política de cookies'}>
      <p>
        {es
          ? 'Una cookie es un pequeño fichero que se descarga en tu dispositivo al acceder a determinadas páginas web. En esta web utilizamos cookies y tecnologías de almacenamiento similares de forma muy limitada, tal y como se describe a continuación.'
          : 'Una galeta (cookie) és un petit fitxer que es descarrega al teu dispositiu en accedir a determinades pàgines web. En aquesta web fem servir galetes i tecnologies d\'emmagatzematge similars de manera molt limitada, tal com es descriu a continuació.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Cookies técnicas y de preferencias' : 'Galetes tècniques i de preferències'}
      </h2>
      <p>
        {es
          ? 'Guardamos en el almacenamiento local de tu navegador tu decisión sobre el aviso de cookies, para no volver a mostrártelo en cada visita. Esta información permanece en tu dispositivo y no se envía a nuestros servidores. Estas tecnologías están exentas de consentimiento por ser estrictamente necesarias.'
          : 'Desem a l\'emmagatzematge local del teu navegador la teva decisió sobre l\'avís de galetes, per no tornar-te\'l a mostrar a cada visita. Aquesta informació es manté al teu dispositiu i no s\'envia als nostres servidors. Aquestes tecnologies estan exemptes de consentiment perquè són estrictament necessàries.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Cookies de análisis (medición de audiencia)' : 'Galetes d\'anàlisi (mesura d\'audiència)'}
      </h2>
      <p>
        {es
          ? 'Utilizamos Vercel Analytics para conocer de forma agregada y anónima cómo se usa la web (páginas visitadas, dispositivo, país). Este servicio está diseñado para respetar la privacidad y no emplea cookies de seguimiento ni recopila datos personales identificables.'
          : 'Utilitzem Vercel Analytics per conèixer de manera agregada i anònima com s\'utilitza la web (pàgines visitades, dispositiu, país). Aquest servei està dissenyat per respectar la privacitat i no fa servir galetes de seguiment ni recull dades personals identificables.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Cookies de terceros' : 'Galetes de tercers'}
      </h2>
      <p>
        {es
          ? 'La sección «Visítanos» incorpora un mapa de Google Maps. Al cargarlo, Google puede instalar cookies propias sobre las que no tenemos control. Puedes consultar su política en policies.google.com/technologies/cookies.'
          : 'La secció «Visita\'ns» incorpora un mapa de Google Maps. En carregar-lo, Google pot instal·lar galetes pròpies sobre les quals no tenim control. Pots consultar-ne la política a policies.google.com/technologies/cookies.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Gestión de cookies' : 'Gestió de les galetes'}
      </h2>
      <p>
        {es
          ? 'Puedes aceptar o rechazar el aviso de cookies en el banner que aparece al entrar. Además, puedes configurar tu navegador para bloquear o eliminar las cookies en cualquier momento; consulta la ayuda de tu navegador para saber cómo hacerlo.'
          : 'Pots acceptar o rebutjar l\'avís de galetes al bàner que apareix en entrar. A més, pots configurar el teu navegador per bloquejar o eliminar les galetes en qualsevol moment; consulta l\'ajuda del teu navegador per saber com fer-ho.'}
      </p>
    </LegalPage>
  );
}
