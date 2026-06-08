import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';
import { business } from '@/content/config';

export default async function AvisLegal({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const es = locale === 'es';
  const address = `${business.street}, ${business.postalCode} ${business.city} (${business.region})`;

  return (
    <LegalPage title={es ? 'Aviso legal' : 'Avís legal'}>
      <h2 className="font-display text-2xl text-cream">
        {es ? '1. Datos identificativos' : '1. Dades identificatives'}
      </h2>
      <p>
        {es
          ? 'En cumplimiento del deber de información recogido en la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos del titular de este sitio web:'
          : 'En compliment del deure d\'informació recollit a la Llei 34/2002, de Serveis de la Societat de la Informació i de Comerç Electrònic (LSSI-CE), es faciliten les dades següents del titular d\'aquest lloc web:'}
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{es ? 'Titular: ' : 'Titular: '}{business.name}</li>
        <li>NIF/CIF: {/* TODO-CLIENT: NIF/CIF del titular */}—</li>
        <li>{es ? 'Domicilio: ' : 'Domicili: '}{address}</li>
        <li>{es ? 'Teléfono: ' : 'Telèfon: '}{business.phone}</li>
        <li>{es ? 'Correo electrónico: ' : 'Correu electrònic: '}{business.email}</li>
        <li>{es ? 'Actividad: peluquería unisex.' : 'Activitat: perruqueria unisex.'}</li>
      </ul>

      <h2 className="font-display text-2xl text-cream">
        {es ? '2. Condiciones de uso' : '2. Condicions d\'ús'}
      </h2>
      <p>
        {es
          ? 'El acceso y la navegación por este sitio web atribuyen la condición de usuario e implican la aceptación de las presentes condiciones. El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para incurrir en actividades ilícitas o contrarias a la buena fe y al orden público.'
          : 'L\'accés i la navegació per aquest lloc web atribueixen la condició d\'usuari i impliquen l\'acceptació d\'aquestes condicions. L\'usuari es compromet a fer un ús adequat dels continguts i a no emprar-los per dur a terme activitats il·lícites o contràries a la bona fe i a l\'ordre públic.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? '3. Propiedad intelectual e industrial' : '3. Propietat intel·lectual i industrial'}
      </h2>
      <p>
        {es
          ? 'Todos los contenidos del sitio web (textos, fotografías, logotipos, diseño y código) son titularidad del responsable o de terceros que han autorizado su uso. Queda prohibida su reproducción, distribución o transformación sin autorización expresa.'
          : 'Tots els continguts del lloc web (textos, fotografies, logotips, disseny i codi) són titularitat del responsable o de tercers que n\'han autoritzat l\'ús. Queda prohibida la seva reproducció, distribució o transformació sense autorització expressa.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? '4. Responsabilidad' : '4. Responsabilitat'}
      </h2>
      <p>
        {es
          ? 'El titular no se hace responsable de los daños derivados del uso del sitio web ni de la información facilitada a través de él. Los precios y horarios publicados son orientativos y pueden variar; se recomienda confirmarlos por teléfono.'
          : 'El titular no es fa responsable dels danys derivats de l\'ús del lloc web ni de la informació facilitada a través seu. Els preus i horaris publicats són orientatius i poden variar; es recomana confirmar-los per telèfon.'}
      </p>

      <h2 className="font-display text-2xl text-cream">
        {es ? '5. Legislación aplicable' : '5. Legislació aplicable'}
      </h2>
      <p>
        {es
          ? 'Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier controversia, las partes se someten a los juzgados y tribunales del domicilio del usuario.'
          : 'Aquestes condicions es regeixen per la legislació espanyola. Per a la resolució de qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals del domicili de l\'usuari.'}
      </p>
    </LegalPage>
  );
}
