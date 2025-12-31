# Drone Videos Website

Επαγγελματική ιστοσελίδα για την προβολή βίντεο από drone.

## Χαρακτηριστικά

- ✨ Σύγχρονο και επαγγελματικό design
- 📱 Responsive (λειτουργεί σε όλες τις συσκευές)
- 🎥 Video gallery με preview
- 🚀 Γρήγορη και ελαφριά
- 💰 Χωρίς κόστος (static hosting)

## Εγκατάσταση

1. Κάντε clone ή κατεβάστε τα αρχεία
2. Προσθέστε YouTube URLs στο `script.js`
3. Προσθέστε φωτογραφίες στον φάκελο `images/` (προαιρετικό)

## Προσθήκη Φωτογραφιών στο Hero Section (Προαιρετικό)

1. Δημιουργήστε έναν φάκελο `images` στη ρίζα του project
2. Τοποθετήστε τις φωτογραφίες σας εκεί (JPG, PNG)
3. Ανοίξτε το `script.js` και ενημερώστε τον πίνακα `heroImages`:
```javascript
const heroImages = [
    "images/your-photo1.jpg",
    "images/your-photo2.jpg",
    "images/your-photo3.jpg",
    // Προσθέστε περισσότερες φωτογραφίες...
];
```
Οι φωτογραφίες θα εμφανίζονται σε slideshow αριστερά και δεξιά του κειμένου, αλλάζοντας κάθε 5 δευτερόλεπτα.

## Προσθήκη YouTube Βίντεο

Ανοίξτε το `script.js` και προσθέστε τα YouTube βίντεο σας στον πίνακα `videos`:

```javascript
const videos = [
    {
        title: "Ο τίτλος του βίντεο",
        description: "Η περιγραφή",
        src: "https://www.youtube.com/watch?v=VIDEO_ID",
        category: "Τοπία"
    },
    // Προσθέστε περισσότερα...
];
```

**Σημείωση:** Η ιστοσελίδα υποστηρίζει **μόνο YouTube βίντεο**. Απλά προσθέστε το YouTube URL.

## Hosting (Χωρίς Κόστος)

Μπορείτε να φιλοξενήσετε την ιστοσελίδα δωρεάν σε:

- **GitHub Pages**: [https://pages.github.com/](https://pages.github.com/)
- **Netlify**: [https://www.netlify.com/](https://www.netlify.com/) (drag & drop)
- **Vercel**: [https://vercel.com/](https://vercel.com/)

### GitHub Pages (Προτεινόμενο)

1. Δημιουργήστε ένα repository στο GitHub
2. Ανεβάστε τα αρχεία
3. Πηγαίνετε στα Settings > Pages
4. Επιλέξτε branch `main` και folder `/ (root)`
5. Η ιστοσελίδα θα είναι διαθέσιμη σε: `https://yourusername.github.io/repository-name`

## Προσαρμογές

- **Χρώματα**: Αλλάξτε τις μεταβλητές CSS στο `style.css` (section `:root`)
- **Κείμενα**: Επεξεργαστείτε το `index.html`
- **Layout**: Προσαρμόστε το grid στο `style.css`

## Σημειώσεις

- Τα βίντεο πρέπει να είναι σε μορφή MP4
- Για καλύτερη απόδοση, χρησιμοποιήστε συμπιεσμένα βίντεο (H.264)
- Το μέγεθος αρχείων επηρεάζει την ταχύτητα φόρτωσης

## Άδεια

Ελεύθερη χρήση για προσωπικές και επαγγελματικές χρήσεις.

