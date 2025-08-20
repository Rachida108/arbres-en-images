const Privacy = () => {
  return (
    <div>
      <section className="privacy-policy">
        <h1>Mentions légales</h1>
        <p>
          <i>Version : 27 juin 2025</i>
        </p>
        <h2>1. Introduction</h2>
        <p>
          Bienvenue sur "Arbres en Images" (le « Site »), banque d’images
          collaborative dédiée à l’identification des arbres. La présente
          politique de confidentialité décrit de manière transparente la façon
          dont nous collectons, utilisons, stockons et protégeons vos données
          personnelles et vos photographies, conformément au Règlement (UE)
          2016/679 (« RGPD ») et à la loi française Informatique et Libertés.
        </p>
        <h2>2. Responsable du traitement</h2>
        <ul>
          <li>
            Responsable : [Nom de l’association ou de la société éditrice]
          </li>
          <li>Adresse postale : [Adresse complète]</li>
          <li>
            Courriel :{" "}
            <a href="mailto:privacy@arbresenimages.fr">
              privacy@arbresenimages.fr
            </a>
          </li>
          <li>Numéro SIREN : XXX XXX XXX 000XX</li>
        </ul>
        <h2>3. Données personnelles collectées</h2>
        <table className="table-wrapper">
          <thead>
            <tr>
              <th scope="col">Catégorie</th>
              <th scope="col">Exemples</th>
              <th scope="col">Origine</th>
              <th scope="col">Caractère obligatoire</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Identité</th>
              <td>Nom d’utilisateur, adresse e-mail</td>
              <td>Fournies par l’utilisateur lors de l’inscription</td>
              <td>Oui</td>
            </tr>
            <tr>
              <th scope="row">Authentification</th>
              <td>Jeton JWT (cookie httpOnly), mot de passe haché </td>
              <td>Générées lors de la connexion</td>
              <td>Oui</td>
            </tr>
            <tr>
              <th scope="row">Contenu</th>
              <td>Photographies d’arbres, légendes, métadonnées EXIF</td>
              <td>Fournies par l’utilisateur via l’upload</td>
              <td>Facultatif (mais nécessaire pour contribuer)</td>
            </tr>
            <tr>
              <th scope="row">Données techniques</th>
              <td>Adresse IP, type/navigateur, logs serveurs </td>
              <td>Collectées automatiquement </td>
              <td>Oui</td>
            </tr>
            <tr>
              <th scope="row">Préférences</th>
              <td>Langue d’interface, paramètres d’accessibilité</td>
              <td>Cookie de préférences</td>
              <td>Facultatif</td>
            </tr>
          </tbody>
        </table>
        <h2>4. Finalités du traitement & bases légales</h2>
        <table className="table-wrapper">
          <thead>
            <tr>
              <th scope="col">Finalité</th>
              <th scope="col">Description</th>
              <th scope="col">Base légale (RGPD)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gestion des comptes</td>
              <td>Création, connexion, sécurisation des comptes</td>
              <td>Contrat (art. 6 §1 b)</td>
            </tr>
            <tr>
              <td>Publication & partages de photos</td>
              <td>
                Affichage public sur le Site pour l’identification botanique
              </td>
              <td>Consentement (art. 6 §1 a) </td>
            </tr>
            <tr>
              <td>Fonctionnement du Site</td>
              <td>Sauvegardes, journalisation, détection d’abus</td>
              <td>Intérêt légitime (art. 6 §1 f)</td>
            </tr>
            <tr>
              <td>Obligations légales </td>
              <td>
                Réponse aux demandes légales, facturation (le cas échéant){" "}
              </td>
              <td>Obligation légale (art. 6 §1 c) </td>
            </tr>
          </tbody>
        </table>
        <h2>5. Cookies</h2>
        <p>Le Site n’utilise que des cookies strictement nécessaires :</p>
        <table className="table-wrapper">
          <thead>
            <tr>
              <th scope="col">Cookie</th>
              <th scope="col">Type</th>
              <th scope="col">Durée</th>
              <th scope="col">Finalité</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>`ai_session`</td>
              <td>httpOnly – JWT</td>
              <td>7 jours</td>
              <td>Authentification sécurisée</td>
            </tr>
            <tr>
              <td>`ai_pref_lang`</td>
              <td>Cookie de préférence </td>
              <td>6 mois</td>
              <td>Mémorisation de la langue</td>
            </tr>
            <tr>
              <td>`ai_cookie_consent`</td>
              <td>Cookie fonctionnel</td>
              <td>12 mois</td>
              <td>Sauvegarde de votre choix relatif aux cookies</td>
            </tr>
          </tbody>
        </table>
        <p>
          <i>
            Aucun cookie publicitaire ou de suivi tiers (Google Analytics,
            Facebook Pixel,etc.) n’est déposé.
          </i>
        </p>
        <h2>Gestion de vos cookies</h2>
        <p>
          Vous pouvez désactiver ou supprimer les cookies via les paramètres de
          votre navigateur. Sachez toutefois que la suppression du cookie
          `ai_session` empêchera l’accès à votre compte.
        </p>
        <h2>6. Partage et destinataires des données</h2>
        <p>
          Vos photographies deviennent accessibles aux autres utilisateurs
          connectés. Les données personnelles (e-mail, IP, logs, etc.) sont
          accessibles uniquement :
          <ul>
            <li>Au personnel habilité du site "Arbres en Images" ;</li>
            <li>
              À nos prestataires techniques (hébergeur, sauvegarde) soumis à des
              obligations de confidentialité et situés dans l’UE.
            </li>
          </ul>
        </p>
        <h2>7. Durée de conservation</h2>
        <table className="table-wrapper">
          <thead>
            <tr>
              <th scope="col">Donnée</th>
              <th scope="col">Durée</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Compte & photos</td>
              <td>
                Jusqu’à suppression par l’utilisateur ou inactivité &gt; 36 mois
              </td>
            </tr>
            <tr>
              <td>Logs de connexion</td>
              <td>12 mois </td>
            </tr>
            <tr>
              <td>Sauvegardes chiffrées</td>
              <td> 30 jours</td>
            </tr>
          </tbody>
        </table>
        <h2>8. Sécurité</h2>
        <p>Nous mettons en œuvre : </p>
        <ul>
          <li>Chiffrement TLS (HTTPS) ;</li>
          <li> Stockage chiffré des mots de passe (bcrypt)</li>
          <li>Isolation des environnements serveurs</li>
          <li>Contrôle d’accès granulaire (rôles admin, utilisateur)</li>
          <li>Sauvegardes régulières et tests de restauration.</li>
        </ul>
        <h2>9. Accessibilité numérique</h2>
        <p>
          Le site Arbres en Images s’engage à respecter les principes
          d’accessibilité numérique, conformément au Référentiel général
          d’amélioration de l’accessibilité (RGAA) et à la directive européenne
          (UE) 2016/2102. Nous mettons en œuvre des pratiques visant à rendre
          nos contenus accessibles au plus grand nombre, notamment aux personnes
          en situation de handicap (visuel, auditif, moteur ou cognitif). Cela
          inclut : des contrastes suffisants, une navigation clavier, des textes
          alternatifs pour les images, une structure sémantique claire du code,
          et la compatibilité avec les lecteurs d’écran. Si vous constatez une
          difficulté d’accès à une information ou à une fonctionnalité, vous
          pouvez nous contacter à l’adresse suivante :{" "}
          <a href="mailto:accessibilite@arbresenimages.fr">
            accessibilite@arbresenimages.fr
          </a>
          , afin que nous puissions y remédier dans les meilleurs délais.
        </p>
        <h2>10. Vos droits</h2>
        <p>
          Conformément aux articles 15 à 22 RGPD, vous disposez des droits :
        </p>
        <ul>
          <li>Accès, rectification, effacement ;</li>
          <li>Opposition ou limitation du traitement ;</li>
          <li>Portabilité des données ;</li>
          <li>
            Retrait du consentement (publication de photos) à tout moment.
          </li>
        </ul>
        <p>
          {" "}
          Vous pouvez exercer ces droits en nous écrivant à{" "}
          <a href="mailto:privacy@arbresenimages.fr">
            privacy@arbresenimages.fr
          </a>{" "}
          en joignant une preuve d’identité. Vous avez également le droit
          d’introduire une réclamation auprès de la{" "}
          <a href="https://www.cnil.fr">CNIL</a>
        </p>
        <h2>11. Utilisation des photographies</h2>
        <p>En téléversant une photographie, vous garantissez :</p>
        <ol>
          <li>Être l’auteur ou disposer des droits nécessaires ;</li>
          <li>
            Accorder à "Arbres en Images" une licence non exclusive, gratuite,
            mondiale, pour afficher la photo sur le Site et ses déclinaisons
            mobiles.
          </li>
        </ol>
        La photographie ne sera jamais utilisée à d’autres fins (commerciales,
        marketing, IA, etc.) sans votre consentement explicite.
        <h2>12. Respect des droits des autres utilisateurs</h2>
        <p>Il est strictement interdit : </p>
        <ul>
          <li>
            De télécharger, republier ou exploiter en dehors du Site les photos
            mises en ligne par d’autres utilisateurs sans autorisation explicite
            ;{" "}
          </li>
          <li>
            D’utiliser les photos à des fins commerciales ou de formation
            d’algorithmes d’IA.
          </li>
        </ul>
        <p>
          Tout manquement pourra entraîner la suspension du compte et
          d’éventuelles poursuites.
        </p>
        <h2>13. Transferts hors de l’Espace économique européen</h2>
        <p>
          Les serveurs sont situés en France. Aucun transfert hors EEE n’est
          réalisé. Si cela devait changer, nous mettrions en place des clauses
          contractuelles types et vous en seriez informés.
        </p>
        <h2>14. Mise à jour de la politique</h2>
        <p>
          La présente politique peut être modifiée pour refléter l’évolution
          légale ou technique. Vous serez informé(e) par e-mail et/ou via une
          bannière lors de votre prochaine connexion.
        </p>
        <h2>15. Contact</h2>
        <p>Pour toute question relative à la protection de vos données : </p>
        <ul>
          <li>
            Courriel :{" "}
            <a href="mailto:privacy@arbresenimages.fr">
              privacy@arbresenimages.fr
            </a>
          </li>
          <li>Adresse postale : Place de l'Horloge, 84000 Avignon, France</li>
        </ul>
      </section>
    </div>
  );
};

export default Privacy;
