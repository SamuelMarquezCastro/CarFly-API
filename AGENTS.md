# Afspraken voor CarFly-API

## Issues en branches
- Begin pas met bouwen als er een issuenummer is.
- Werk per issue op een eigen branch met de naam `githubnaam/issueN`.
- Werk niet direct op `main`.
- Houd wijzigingen beperkt tot wat in het issue staat.

## Commits
- Commit niet zonder review en toestemming van de gebruiker.
- Gebruik Conventional Commits en een korte, duidelijke commitboodschap.
- Zet tijdens het werk `Refs #N` in de commitfooter.
- Gebruik pas `Fixes #N` wanneer het issue echt is afgerond.

## Commitreflectie
- Schrijf de reflectie niet zelf.
- Stel bij het sluiten van een issue deze vragen een voor een aan de gebruiker:
  - Wat heb je geleerd?
  - Waar hielp AI je echt vooruit?
  - Waar moest je AI bijsturen of je prompt aanpassen?
  - Wat doe je de volgende keer anders?
- Voeg alleen concrete antwoorden van de gebruiker toe, in hun eigen woorden.

## Review en pull requests
- Bespreek of controleer wijzigingen voordat ze worden gecommit.
- Maak geen commit op `main`.
- Lever wijzigingen aan via een pull request naar `main`.
- Laat het andere teamlid de pull request reviewen.

## Projectstijl
- Gebruik Node.js met Express en JavaScript-modules (`type: module`).
- Leg nieuwe keuzes en wijzigingen kort uit in gewone taal.
- Voeg nog geen endpoints, databasecode of andere extra functionaliteit toe tenzij het issue dat vraagt.

## Secrets en gegevens
- Commit nooit API-sleutels, wachtwoorden, tokens, certificaten of andere secrets.
- Gebruik voor gevoelige configuratie omgevingsvariabelen of secret management.
- Houd `.env` buiten Git; gebruik alleen voorbeelden zonder echte waarden.
