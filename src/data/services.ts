import type { ImageMetadata } from 'astro';

import botox from '@/assets/img/faciales-botox.jpg';
import hifu from '@/assets/img/faciales-hifu.jpg';
import nctf from '@/assets/img/faciales-nctf.jpg';
import plasma from '@/assets/img/faciales-plasma.jpg';
import astrodome from '@/assets/img/faciales-astrodome.jpg';
import hydro from '@/assets/img/faciales-hydro.jpg';
import hollywood from '@/assets/img/faciales-hollywood.jpg';
import nanopore from '@/assets/img/faciales-nanopore.jpg';
import hilos from '@/assets/img/corporales-hilos.jpg';
import vitaminas from '@/assets/img/spa-vitamina.jpg';
import rejuv from '@/assets/img/medicina-rejuvenecimiento.jpg';

import acne from '@/assets/img/medicina-acne.jpg';
import secuelas from '@/assets/img/medicina-secuelas.jpg';
import cicatrices from '@/assets/img/medicina-cicatrices.jpg';
import manchas from '@/assets/img/medicina-imperfecciones.jpg';
import estrias from '@/assets/img/medicina-estrias.jpg';
import lunares from '@/assets/img/medicina-lunares.jpg';
import tatuajes from '@/assets/img/medicina-tatuajes.jpg';
import onico from '@/assets/img/medicina-onicomicosis.jpg';

import celulitis from '@/assets/img/corporales-celulitis.jpg';
import lipo from '@/assets/img/corporales-lipo.jpg';
import flacidez from '@/assets/img/corporales-flacid.jpg';
import glutes from '@/assets/img/corporales-glutes.jpg';
import tesla from '@/assets/img/corporales-teslaformer.jpg';
import fibrosis from '@/assets/img/corporales-fibrosis.jpg';

import depilacion from '@/assets/img/medicina-depilacion.jpg';
import depi2 from '@/assets/img/capilares-depi.jpg';
import cabello from '@/assets/img/capilares-cabello.jpg';
import spaday from '@/assets/img/spa-day.jpg';

export type Service = {
  slug: string;
  name: string;
  /** Problema que resuelve, en lenguaje del paciente */
  concern: string;
  /** Beneficio principal (copy de conversión) */
  benefit: string;
  image: ImageMetadata;
  tags: string[];
};

export type Category = {
  id: string;
  code: string;
  label: string;
  title: string;
  intro: string;
  services: Service[];
};

export const categories: Category[] = [
  {
    id: 'facial',
    code: '01',
    label: 'Rostro',
    title: 'Rejuvenecimiento facial sin cirugía',
    intro:
      'Tratamientos médicos que devuelven firmeza, luminosidad y frescura conservando tus rasgos. El objetivo nunca es cambiarte: es que te veas descansada, natural y como la mejor versión de ti.',
    services: [
      {
        slug: 'toxina-botulinica',
        name: 'Toxina botulínica (Bótox)',
        concern: 'Arrugas de expresión en frente, entrecejo y patas de gallo',
        benefit: 'Suaviza las líneas sin congelar tu expresión. Resultado natural, sin tiempo de recuperación.',
        image: botox,
        tags: ['15–20 min', 'Sin incapacidad'],
      },
      {
        slug: 'hifu-lifting',
        name: 'HIFU · Lifting sin cirugía',
        concern: 'Flacidez en óvalo facial, papada y cuello',
        benefit: 'Ultrasonido focalizado que estimula colágeno profundo para un efecto lifting progresivo.',
        image: hifu,
        tags: ['Tecnología', 'Sin agujas'],
      },
      {
        slug: 'nctf-vitaminas',
        name: 'NCTF® · Cóctel de vitaminas',
        concern: 'Piel apagada, deshidratada o con textura irregular',
        benefit: 'Ácido hialurónico + más de 50 activos que revitalizan la piel desde adentro. Glow real y duradero.',
        image: nctf,
        tags: ['Biorrevitalización', 'Glow'],
      },
      {
        slug: 'plasma-rico-en-plaquetas',
        name: 'Plasma rico en plaquetas',
        concern: 'Pérdida de colágeno, poros y cicatrices leves',
        benefit: 'Regeneración con tus propios factores de crecimiento. Piel más firme, uniforme y sana.',
        image: plasma,
        tags: ['Autólogo', 'Regenerativo'],
      },
      {
        slug: 'hilos-tensores',
        name: 'Hilos tensores',
        concern: 'Descolgamiento de pómulos, surcos y mandíbula',
        benefit: 'Efecto tensor inmediato y bioestimulación de colágeno a mediano plazo.',
        image: hilos,
        tags: ['Efecto inmediato', 'Reabsorbibles'],
      },
      {
        slug: 'hydrafacial',
        name: 'Hydrafacial',
        concern: 'Poros obstruidos, puntos negros y piel opaca',
        benefit: 'Limpieza, exfoliación e hidratación profunda en una sola sesión. Piel lista para cualquier evento.',
        image: hydro,
        tags: ['45 min', 'Apto todo tipo de piel'],
      },
      {
        slug: 'facial-astrodome',
        name: 'Facial Astrodome',
        concern: 'Piel cansada, sin colágeno ni nutrición',
        benefit: 'Fototerapia LED de cúpula que nutre la piel y reactiva su producción de colágeno.',
        image: astrodome,
        tags: ['LED', 'Relajante'],
      },
      {
        slug: 'hollywood-peel',
        name: 'Hollywood Peel',
        concern: 'Grasa, poros dilatados y tono desigual',
        benefit: 'Láser con carbón activado que afina el poro y deja un acabado de alfombra roja.',
        image: hollywood,
        tags: ['Láser', 'Sin descamación'],
      },
      {
        slug: 'nanopore',
        name: 'Nanopore',
        concern: 'Textura irregular y absorción deficiente de activos',
        benefit: 'Micro-canales que potencian la penetración de activos para una piel más lisa y luminosa.',
        image: nanopore,
        tags: ['Textura', 'Luminosidad'],
      },
      {
        slug: 'rejuvenecimiento-facial',
        name: 'Protocolo de rejuvenecimiento',
        concern: 'Varios signos de envejecimiento a la vez',
        benefit: 'Plan combinado y escalonado diseñado por la médica según tu edad, piel y objetivos.',
        image: rejuv,
        tags: ['Personalizado', 'Combinado'],
      },
      {
        slug: 'revitalizacion-con-vitaminas',
        name: 'Revitalización con vitaminas',
        concern: 'Rostro sin brillo por estrés, sol o falta de sueño',
        benefit: 'Infusión de vitaminas y antioxidantes para recuperar la vitalidad de tu piel.',
        image: vitaminas,
        tags: ['Antioxidante', 'Mantenimiento'],
      },
    ],
  },
  {
    id: 'piel',
    code: '02',
    label: 'Piel',
    title: 'Medicina estética de la piel',
    intro:
      'Diagnóstico médico y tecnología láser para tratar el problema de raíz, no solo maquillarlo. Acné, cicatrices, manchas y lesiones tratadas con criterio clínico.',
    services: [
      {
        slug: 'tratamiento-acne',
        name: 'Tratamiento del acné',
        concern: 'Brotes activos, inflamación y exceso de grasa',
        benefit: 'Protocolo médico que controla el brote y previene nuevas marcas. Recupera la confianza frente al espejo.',
        image: acne,
        tags: ['Médico', 'Seguimiento'],
      },
      {
        slug: 'secuelas-de-acne',
        name: 'Secuelas de acné',
        concern: 'Huellas, hoyuelos y manchas post-acné',
        benefit: 'Láser CO₂, plasma y limpieza profunda combinados para una piel visiblemente más lisa.',
        image: secuelas,
        tags: ['Láser CO₂', 'PRP'],
      },
      {
        slug: 'cicatrices',
        name: 'Cicatrices',
        concern: 'Cicatrices quirúrgicas, por accidentes o quemaduras',
        benefit: 'Remodelación del tejido para que la cicatriz se integre y deje de ser protagonista.',
        image: cicatrices,
        tags: ['Láser', 'Remodelación'],
      },
      {
        slug: 'manchas-e-imperfecciones',
        name: 'Manchas e imperfecciones',
        concern: 'Melasma, manchas solares y tono desigual',
        benefit: 'Despigmentación médica progresiva y segura para un tono uniforme.',
        image: manchas,
        tags: ['Despigmentante', 'Tono uniforme'],
      },
      {
        slug: 'estrias',
        name: 'Estrías',
        concern: 'Estrías rojas o blancas en abdomen, caderas o piernas',
        benefit: 'Estimulación de colágeno que mejora textura, color y profundidad de la estría.',
        image: estrias,
        tags: ['Corporal', 'Colágeno'],
      },
      {
        slug: 'retiro-de-lunares',
        name: 'Retiro de lunares y verrugas',
        concern: 'Lesiones benignas que incomodan o afectan tu imagen',
        benefit: 'Evaluación médica previa y retiro preciso con mínima marca.',
        image: lunares,
        tags: ['Evaluación médica', 'Rápido'],
      },
      {
        slug: 'eliminacion-de-tatuajes',
        name: 'Eliminación de tatuajes',
        concern: 'Tatuajes que ya no te representan',
        benefit: 'Láser que fragmenta el pigmento sesión a sesión, cuidando la piel circundante.',
        image: tatuajes,
        tags: ['Láser', 'Por sesiones'],
      },
      {
        slug: 'onicomicosis',
        name: 'Onicomicosis (hongos en uñas)',
        concern: 'Uñas engrosadas, amarillentas o quebradizas',
        benefit: 'Láser antifúngico indoloro, sin medicamentos orales prolongados.',
        image: onico,
        tags: ['Láser', 'Indoloro'],
      },
    ],
  },
  {
    id: 'corporal',
    code: '03',
    label: 'Cuerpo',
    title: 'Tratamientos corporales y moldeo',
    intro:
      'Reduce medidas, tonifica y reafirma con aparatología médica no invasiva. Resultados medibles, sin quirófano y sin pausar tu vida.',
    services: [
      {
        slug: 'teslaformer',
        name: 'Teslaformer · Tonificación',
        concern: 'Abdomen, glúteos o piernas sin tono muscular',
        benefit: 'Estimulación electromagnética que equivale a miles de contracciones. Abdomen tonificado sin esfuerzo.',
        image: tesla,
        tags: ['Sin esfuerzo', '30 min'],
      },
      {
        slug: 'lipo-sin-cirugia',
        name: 'Lipo sin cirugía',
        concern: 'Grasa localizada que no cede con dieta ni ejercicio',
        benefit: 'Reduce adiposidad localizada y medidas de forma no invasiva.',
        image: lipo,
        tags: ['No invasivo', 'Reduce medidas'],
      },
      {
        slug: 'celulitis',
        name: 'Celulitis',
        concern: 'Piel de naranja en muslos y glúteos',
        benefit: 'Protocolo combinado que mejora circulación, textura y aspecto de la piel.',
        image: celulitis,
        tags: ['Combinado', 'Textura'],
      },
      {
        slug: 'flacidez-corporal',
        name: 'Flacidez corporal',
        concern: 'Piel suelta en brazos, abdomen o piernas',
        benefit: 'Reafirmación con radiofrecuencia y bioestimulación de colágeno.',
        image: flacidez,
        tags: ['Reafirmante', 'Colágeno'],
      },
      {
        slug: 'gluteos',
        name: 'Levantamiento de glúteos',
        concern: 'Glúteos sin volumen o con pérdida de firmeza',
        benefit: 'Más proyección y firmeza sin implantes ni cirugía.',
        image: glutes,
        tags: ['Sin cirugía', 'Volumen'],
      },
      {
        slug: 'fibrosis-post-lipo',
        name: 'Fibrosis post-lipoescultura',
        concern: 'Endurecimientos e irregularidades tras una cirugía',
        benefit: 'Tratamiento especializado que suaviza la fibrosis y mejora el resultado de tu cirugía.',
        image: fibrosis,
        tags: ['Post-operatorio', 'Especializado'],
      },
    ],
  },
  {
    id: 'laser-bienestar',
    code: '04',
    label: 'Láser y bienestar',
    title: 'Depilación láser, capilar y bienestar',
    intro:
      'Tecnología para liberarte de lo que te incomoda y rituales para recargar energía. Porque cuidarte también es salud.',
    services: [
      {
        slug: 'depilacion-laser',
        name: 'Depilación láser',
        concern: 'Vello, foliculitis y vellos encarnados',
        benefit: 'Reducción progresiva y duradera del vello. Piel suave sin irritación de la cera o la cuchilla.',
        image: depilacion,
        tags: ['Hombre y mujer', 'Todas las zonas'],
      },
      {
        slug: 'depilacion-laser-zonas',
        name: 'Depilación láser por zonas',
        concern: 'Axilas, bikini, piernas, rostro o espalda',
        benefit: 'Paquetes por zona para avanzar a tu ritmo y con presupuesto claro.',
        image: depi2,
        tags: ['Paquetes', 'Rápido'],
      },
      {
        slug: 'tratamiento-capilar',
        name: 'Tratamiento capilar',
        concern: 'Caída del cabello y pérdida de densidad',
        benefit: 'Protocolos médicos que fortalecen el folículo y frenan la caída.',
        image: cabello,
        tags: ['Hombre y mujer', 'Médico'],
      },
      {
        slug: 'spa-day',
        name: 'Spa Day LaClinic',
        concern: 'Estrés, cansancio y necesidad de una pausa',
        benefit: 'Un ritual completo de cuidado para salir renovada por dentro y por fuera.',
        image: spaday,
        tags: ['Experiencia', 'Regalo ideal'],
      },
    ],
  },
];

export const allServices = categories.flatMap((c) => c.services);
