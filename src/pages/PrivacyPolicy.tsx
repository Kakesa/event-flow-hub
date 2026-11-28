import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import WeddingPublicLayout from '@/components/landing/WeddingPublicLayout';
import { SITE_NAME, SITE_URL } from '@/config/site';

const CONTACT_EMAIL = 'espoirkakesa2@gmail.com';
const CONTACT_PHONE = '+243 828 863 897';

const sections = [
  {
    title: '1. Responsable du traitement',
    body: (
      <>
        <p>
          Le site <strong>{SITE_NAME}</strong> ({SITE_URL}) est édité et opéré par Espoir Kakesa.
          Pour toute question relative à vos données personnelles, contactez-nous à{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#b8956c] underline">
            {CONTACT_EMAIL}
          </a>{' '}
          ou au {CONTACT_PHONE}.
        </p>
      </>
    ),
  },
  {
    title: '2. Données collectées',
    body: (
      <>
        <p>Selon votre usage de la plateforme, nous pouvons collecter :</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>
            <strong>Compte organisateur :</strong> nom, adresse e-mail, numéro de téléphone, mot de
            passe (stocké sous forme hashée), photo de profil éventuelle, préférences de compte.
          </li>
          <li>
            <strong>Connexion Google :</strong> identifiants fournis par Google OAuth (nom, e-mail,
            photo) lorsque vous choisissez cette option.
          </li>
          <li>
            <strong>Événements :</strong> titre, description, date, lieu, images, thématiques et
            paramètres de configuration.
          </li>
          <li>
            <strong>Invités :</strong> nom, e-mail, téléphone, préférences (boissons, régime),
            messages RSVP, codes d’invitation et QR associés.
          </li>
          <li>
            <strong>Invitations &amp; communications :</strong> historique d’envoi (e-mail, WhatsApp,
            SMS simulé), modèles et journaux techniques liés à l’envoi.
          </li>
          <li>
            <strong>Formulaire démo / contact :</strong> nom, e-mail, téléphone, type d’événement et
            message.
          </li>
          <li>
            <strong>Données techniques :</strong> journaux serveur, adresse IP (limitation de débit /
            sécurité), statistiques de visite agrégées.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: '3. Finalités',
    body: (
      <>
        <p>Ces données sont utilisées pour :</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>créer et gérer votre compte et vos événements ;</li>
          <li>envoyer des invitations et permettre les réponses RSVP ;</li>
          <li>assurer le scan QR et le suivi de présence ;</li>
          <li>répondre aux demandes de démonstration ou de contact ;</li>
          <li>sécuriser le service (authentification, anti-abus) ;</li>
          <li>améliorer la plateforme (statistiques anonymisées lorsque possible).</li>
        </ul>
      </>
    ),
  },
  {
    title: '4. Base légale et conservation',
    body: (
      <>
        <p>
          Le traitement repose sur l’exécution du service demandé (contrat / intérêt légitime
          opérationnel) et, le cas échéant, votre consentement (formulaires, cookies techniques
          nécessaires au fonctionnement).
        </p>
        <p className="mt-2">
          Les données de compte et d’événements sont conservées tant que le compte est actif, puis
          peuvent être supprimées ou anonymisées sur demande, sauf obligation légale de conservation.
          Les journaux techniques sont conservés pour une durée limitée liée à la sécurité et au
          diagnostic.
        </p>
      </>
    ),
  },
  {
    title: '5. Destinataires et services tiers',
    body: (
      <>
        <p>
          Vos données ne sont pas vendues. Elles peuvent être traitées par des prestataires
          techniques strictement nécessaires au service, notamment :
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>hébergement cloud (ex. Google Cloud Run) ;</li>
          <li>base de données MongoDB ;</li>
          <li>envoi d’e-mails (service SMTP configuré) ;</li>
          <li>stockage d’images (Cloudinary / stockage objet le cas échéant) ;</li>
          <li>authentification Google (si utilisée) ;</li>
          <li>envoi WhatsApp via l’API Meta lorsque cette fonctionnalité est activée.</li>
        </ul>
      </>
    ),
  },
  {
    title: '6. Sécurité',
    body: (
      <p>
        Nous mettons en œuvre des mesures raisonnables : mots de passe hashés, accès API protégé par
        jeton, contrôles d’autorisation, limitation de débit sur certaines routes, et communication
        HTTPS en production. Aucun système n’est totalement infaillible ; en cas d’incident
        affectant vos données, nous nous efforcerons de vous informer dans les meilleurs délais.
      </p>
    ),
  },
  {
    title: '7. Vos droits',
    body: (
      <>
        <p>Selon la législation applicable, vous pouvez demander :</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>l’accès à vos données ;</li>
          <li>la rectification d’informations inexactes ;</li>
          <li>la suppression de votre compte et des données associées ;</li>
          <li>la limitation ou l’opposition à certains traitements ;</li>
          <li>un export des données vous concernant lorsque cela est techniquement possible.</li>
        </ul>
        <p className="mt-2">
          Pour exercer ces droits, écrivez à{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#b8956c] underline">
            {CONTACT_EMAIL}
          </a>
          . Une vérification d’identité pourra être demandée.
        </p>
      </>
    ),
  },
  {
    title: '8. Cookies et stockage local',
    body: (
      <p>
        Le site utilise le stockage local du navigateur pour la session (jeton d’authentification) et
        éventuellement un service worker PWA pour le cache des ressources. Ces éléments sont
        nécessaires au fonctionnement de l’application et ne sont pas utilisés pour de la publicité
        comportementale tierce.
      </p>
    ),
  },
  {
    title: '9. Modifications',
    body: (
      <p>
        Cette politique peut être mise à jour pour refléter l’évolution du service. La date de mise
        à jour ci-dessous fait foi. En cas de changement substantiel, une information pourra être
        affichée sur le site.
      </p>
    ),
  },
];

const PrivacyPolicy = () => (
  <WeddingPublicLayout>
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-[#7a8b72] hover:text-[#4a5a44] mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;accueil
        </Link>

        <p className="wedding-script text-3xl text-[#b8956c] mb-2">Informations légales</p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#4a5a44] tracking-wide">
          Politique de confidentialité
        </h1>
        <p className="mt-4 text-[#7a8b72] font-light">
          Dernière mise à jour : 28 novembre 2026
        </p>
        <div className="wedding-divider my-8 text-[#b8956c]">✦</div>

        <div className="space-y-10 text-[#4a5a44] leading-relaxed font-light">
          <p>
            La présente politique décrit comment {SITE_NAME} collecte et utilise les données
            personnelles dans le cadre réel de la plateforme (comptes organisateurs, événements,
            invitations, RSVP, formulaires de contact).
          </p>

          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl md:text-2xl font-semibold text-[#4a5a44] mb-3">
                {section.title}
              </h2>
              <div className="text-[#4a5a44]/90">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </section>
  </WeddingPublicLayout>
);

export default PrivacyPolicy;
