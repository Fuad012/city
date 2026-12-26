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
    match /enquiries/{doc} {
      allow create: if request.resource.data.keys().hasOnly(['name','phone','email','address','unit','from','to','guests','total','purpose','idRef','status','at'])
                    && request.resource.data.status == 'new' && request.resource.data.at == request.time
                    && request.resource.data.name is string && request.resource.data.name.size() <= 80;
      allow read, update, delete: if request.auth != null;
    }
    match /stats/{doc} {
      allow read: if request.auth != null;
      allow create, update: if request.resource.data.keys().hasOnly(['v','home','apartment','services','facilities','rates','availability','gallery','reviews','book','contact','unit']);
    }
    match /presence/{sid} {
      allow read, delete: if request.auth != null;
      allow create, update: if request.resource.data.keys().hasOnly(['at']) && request.resource.data.at == request.time;
    }
    match /site/{doc} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /reviews/{doc} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['name','rating','text','at'])
                    && request.resource.data.name is string && request.resource.data.name.size() >= 2 && request.resource.data.name.size() <= 60
                    && request.resource.data.text is string && request.resource.data.text.size() >= 5 && request.resource.data.text.size() <= 600
                    && request.resource.data.rating is int && request.resource.data.rating >= 1 && request.resource.data.rating <= 5
                    && request.resource.data.at == request.time;
      allow delete: if request.auth != null;
    }
    match /ids/{doc} {
      allow create: if request.resource.data.keys().hasOnly(['img','at'])
                    && request.resource.data.img is string
                    && request.resource.data.img.size() < 800000
                    && request.resource.data.at == request.time;
      allow read, delete: if request.auth != null;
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


## Connect the booking form to the Google Form
The booking page asks the same questions as the "Client Registration and Booking Form" and sends the answers to that form.
1. Open the Google Form editor > the three-dot menu > "Get pre-filled link".
2. Type a dummy answer in EVERY question (any date for the date questions, pick an option for the choice questions,
   choose "Other" for the ID type and type anything) and click "Get link".
3. Paste that link to Claude (or read the `entry.123456789` numbers in it: each one belongs to the question you typed the
   dummy answer into) and fill them into `GFORM.e` at the top of bookingform.js.
4. Keep `pageHistory:'0,1'` if the form has two sections (intro page and questions page). Change it if the form has more.
5. The form must accept responses, must not require sign-in or collect emails automatically, and must not contain a
   file-upload question (guests upload their ID photo on the website instead; see below).
Until every code is filled in, the booking page opens WhatsApp with the guest's details instead of sending to the form.
If the owner later adds, removes or reorders questions in the Google Form, update the codes.

## Guest ID uploads
Nothing extra to set up. The booking form shrinks the guest's ID photo and saves it in the same Firestore database
(collection "ids") using the rules in step 2. Guests can add a photo but cannot read any. Only the logged-in owner can
see them: Owner Panel > "Guest ID uploads" > Load ID uploads (tap a photo to enlarge, Download, or Delete).
No billing card and no Firebase Storage are needed. The free Firestore plan holds roughly 2,000 ID photos.
Each Google Form response contains the matching "ID photo ref" inside the ID Number answer.
ID documents are sensitive personal data: delete old uploads once they are no longer needed.

## Guest reviews
Guests post reviews on the Reviews page (name, star rating, comment). They are saved in Firestore (collection "reviews")
and appear on the website immediately. The rules above let anyone read and post a review, and only the logged-in owner can
delete one: Owner Panel > "Guest reviews" > Delete. Reviews from Google or Airbnb that the owner wants to add by hand go in reviews.js.
