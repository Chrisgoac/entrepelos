import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';
import { business } from '@/content/config';

export default async function Privacitat({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const es = locale === 'es';
  const address = `${business.street}, ${business.postalCode} ${business.city} (${business.region})`;

  return (
    <LegalPage title={es ? 'Política de privacidad' : 'Política de privacitat'}>
      <p>
        {es
          ? 'Esta Política de privacidad regula el tratamiento de los datos personales que nos facilites a través de este sitio web, de acuerdo con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).'
          : 'Aquesta Política de privacitat regula el tractament de les dades personals que ens facilitis a través d\'aquest lloc web, d\'acord amb el Reglament (UE) 2016/679 (RGPD) i la Llei Orgànica 3/2018 de Protecció de Dades Personals i garantia dels drets digitals (LOPDGDD).'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Responsable del tratamiento' : 'Responsable del tractament'}
      </h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>{business.name}</li>
        <li>{es ? 'Domicilio: ' : 'Domicili: '}{address}</li>
        <li>{es ? 'Teléfono: ' : 'Telèfon: '}{business.phone}</li>
        <li>{es ? 'Correo electrónico: ' : 'Correu electrònic: '}{business.email}</li>
      </ul>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Finalidad del tratamiento' : 'Finalitat del tractament'}
      </h2>
      <p>
        {es
          ? 'Tratamos los datos que nos facilitas a través del formulario de contacto (nombre, correo electrónico y el contenido de tu mensaje) con la única finalidad de atender tu consulta o solicitud de cita y poder responderte.'
          : 'Tractem les dades que ens facilites a través del formulari de contacte (nom, correu electrònic i el contingut del teu missatge) amb l\'única finalitat d\'atendre la teva consulta o sol·licitud de cita i poder respondre\'t.'}
      </p>

      <h2 className="font-display text-2xl text-cream">{es ? 'Base legal' : 'Base legal'}</h2>
      <p>
        {es
          ? 'La base legal del tratamiento es tu consentimiento, que otorgas al enviar el formulario de contacto (art. 6.1.a del RGPD).'
          : 'La base legal del tractament és el teu consentiment, que atorgues en enviar el formulari de contacte (art. 6.1.a del RGPD).'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Conservación de los datos' : 'Conservació de les dades'}
      </h2>
      <p>
        {es
          ? 'Conservaremos tus datos durante el tiempo necesario para gestionar tu consulta y, posteriormente, durante los plazos legalmente exigibles. Cuando ya no sean necesarios, se suprimirán.'
          : 'Conservarem les teves dades durant el temps necessari per gestionar la teva consulta i, posteriorment, durant els terminis legalment exigibles. Quan ja no siguin necessàries, se suprimiran.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? 'Destinatarios y encargados del tratamiento' : 'Destinataris i encarregats del tractament'}
      </h2>
      <p>
        {es
          ? 'No cedemos tus datos a terceros, salvo obligación legal. Para el funcionamiento del sitio web utilizamos proveedores que actúan como encargados del tratamiento:'
          : 'No cedim les teves dades a tercers, llevat d\'obligació legal. Per al funcionament del lloc web utilitzem proveïdors que actuen com a encarregats del tractament:'}
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>
          {es
            ? 'Vercel Inc. — alojamiento (hosting) y medición de audiencia.'
            : 'Vercel Inc. — allotjament (hosting) i mesura d\'audiència.'}
        </li>
        <li>
          {es
            ? 'Resend (Plus Five Five, Inc.) — envío de los correos generados por el formulario de contacto.'
            : 'Resend (Plus Five Five, Inc.) — enviament dels correus generats pel formulari de contacte.'}
        </li>
      </ul>

      <h2 className="font-display text-2xl text-cream">{es ? 'Tus derechos' : 'Els teus drets'}</h2>
      <p>
        {es
          ? 'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad dirigiéndote a la dirección o al correo electrónico indicados más arriba. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).'
          : 'Pots exercir els teus drets d\'accés, rectificació, supressió, oposició, limitació del tractament i portabilitat adreçant-te a l\'adreça o al correu electrònic indicats més amunt. També tens dret a presentar una reclamació davant l\'Agència Espanyola de Protecció de Dades (www.aepd.es).'}
      </p>

      <h2 className="font-display text-2xl text-cream">{es ? 'Cookies' : 'Galetes'}</h2>
      <p>
        {es
          ? 'Para más información sobre el uso de cookies y tecnologías similares, consulta nuestra Política de cookies.'
          : 'Per a més informació sobre l\'ús de galetes i tecnologies similars, consulta la nostra Política de cookies.'}
      </p>
    </LegalPage>
  );
}
