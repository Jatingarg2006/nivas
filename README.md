# Nivas – Discover Stays, Find Your Place

Nivas is a full-stack accommodation discovery and booking platform that allows users to explore places to stay, share property listings, and exchange experiences through reviews and ratings.

Whether discovering a new destination or sharing a property, Nivas provides a platform to explore and manage accommodation listings.

## Live Demo

**[Explore Nivas](https://wanderlust-3q3v.onrender.com)**

## Features

- **User Authentication:** Secure registration, login, and logout.
- **Explore Properties:** Browse accommodation listings and discover places to stay.
- **Create Listings:** Add properties with descriptions, locations, prices, and images.
- **Listing Management:** Edit and delete your own property listings.
- **Image Uploads:** Upload and manage property images using Cloudinary.
- **Reviews & Ratings:** Share feedback and rate properties.
- **Authorization:** Restrict listing and review modifications to their respective owners.
- **Responsive Interface:** Access the platform across different screen sizes.
- **Error Handling:** Handle invalid requests and application errors.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, EJS, Bootstrap |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js |
| Session Management | Express-session, Connect-Mongo |
| Image Storage | Cloudinary |

## Getting Started

### Prerequisites

- Node.js
- MongoDB Atlas account
- Cloudinary account

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Jatingarg2006/nivas.git
```

**2. Navigate to the project directory**

```bash
cd nivas
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your own credentials.

**Never upload your `.env` file or expose private credentials on GitHub.**

**5. Start the application**

```bash
node app.js
```

Open your browser and visit:

`http://localhost:8080`

## Project Structure

```text
nivas/
│
├── controllers/       # Application logic
├── init/              # Database initialization
├── models/            # Mongoose models
├── public/            # CSS, JavaScript and images
├── routes/            # Express routes
├── utils/             # Utility functions
├── views/             # EJS templates
│
├── middleware.js      # Custom middleware
├── schema.js          # Validation schemas
├── app.js             # Application entry point
├── package.json       # Project dependencies
└── README.md          # Project documentation
```

## Future Enhancements

- Advanced property search and filtering.
- Interactive maps and location-based discovery.
- Personalized property recommendations.
- Enhanced booking experience.

## Author

**Jatin Garg**

[GitHub Profile](https://github.com/Jatingarg2006)

---

Built with ❤️ by Jatin Garg.
