# 📑 Documentation – Réponse API `/find-meeting-slots`

L’API retourne une liste de créneaux horaires disponibles correspondant à la durée demandée, partagés par un maximum de participants.

---

## ✅ Format de la réponse

La réponse est un tableau JSON contenant des objets avec les propriétés suivantes :

- **start** _(string – ISO 8601)_ : date et heure de début du créneau
- **end** _(string – ISO 8601)_ : date et heure de fin du créneau
- **attendees** _(array[string])_ : liste des participants disponibles sur ce créneau

---

## 🧾 Exemple

### Requête

```http
POST /find-meeting-slots
Content-Type: application/json
```
