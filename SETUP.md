# City Nest: Going Live With the Owner Panel

The owner panel lives at yourdomain.com/#admin (also admin.html redirects there).
Until you connect Firebase (free) it runs in DEMO mode: password "citynest", and changes only save in the
browser being used, so visitors will not see them.

## 1. Create the Firebase project
1. https://console.firebase.google.com > Add project (name it "city-nest").
2. Build > Firestore Database > Create database (production mode, nearby region).
3. Build > Authentication > Get started > enable Email/Password.
4. Authentication > Users > Add user: the owner's email and a strong password.
5. Authentication > Settings > User actions: turn OFF "Enable create (sign-up)".

## 2. Security rules (Firestore > Rules), then Publish
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /site/{doc} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}

## 3. Connect the website
Project settings (gear) > Your apps > Web (</>) > register app > copy the firebaseConfig values into
config.js (replace `null`). Commit and push.
Also add your live domain under Authentication > Settings > Authorized domains.

## 4. Using it
Open yourdomain.com/#admin, log in, then:
- Add a booking: choose what the guest booked (Studio, 1, 2 or 3 bedroom) and the dates. The unused rooms
  are locked automatically because the whole compound is one private unit.
- Tap dates in the calendar to block or free them manually.
- Change each apartment's price or switch it on/off. Press Save.

## Reviews
Add real Google/Airbnb reviews (with the guest's permission) to reviews.js. The section appears once it has entries.
