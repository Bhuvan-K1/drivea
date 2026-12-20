# Drivea

Drivea is a simple cloud storage web app. It lets users store files, organize them in folders, share links, and manage deleted items.

## About the Project

Drivea gives each user a private online drive. Users can upload files and keep them in folders. They can search files, change names, move items, and see storage use.

The project solves the problem of keeping files in one place and accessing them from a browser. It also lets users make download links for files or folders.

## Main Features

- **Create an account and sign in**
  - Users can register, log in, and log out.
  - Login uses an HTTP-only cookie.

- **Upload files**
  - Upload more than one file at a time.
  - Uploads are limited to 10 files per request.
  - The default file size limit is 100 MB per file.

- **Create and open folders**
  - Create folders inside other folders.
  - Open folders and use breadcrumbs to move back.

- **Manage files and folders**
  - Rename items.
  - Move files or folders to another folder or to the root drive.
  - Search files by name.
  - Sort files by name, date, or size.

- **Preview and download files**
  - Preview images, videos, audio files, and PDF files.
  - Download files from the preview window.
  - Other file types show a simple "no direct preview" message.

- **Share files and folders**
  - Create a public link for a file or folder.
  - Copy or revoke the link.
  - See the number of times a link was opened.
  - Public links currently give download-only access.

- **Use Trash**
  - Move files and folders to Trash.
  - Restore an item from Trash.
  - Permanently delete one item.
  - Empty all items from Trash.

- **Track storage use**
  - See used storage and the storage limit.
  - New accounts have a 1 GB limit by default.

- **Responsive dashboard**
  - The dashboard works on desktop and mobile screens.

## Technologies Used

### Frontend

- **React 19** - Builds the user interface.
- **Vite 8** - Runs the frontend in development and creates the production build.
- **React Router DOM 7** - Handles pages and protected routes.
- **Axios** - Sends requests from the frontend to the backend.
- **Tailwind CSS 4** - Adds the layout and visual styles.
- **Lucide React** - Provides interface icons.
- **React Hot Toast** - Shows success and error messages.
- **date-fns** - Formats dates shown in the interface.

### Backend

- **Node.js** - Runs the server code.
- **Express 5** - Handles API routes and HTTP requests.
- **JSON Web Token (JWT)** - Creates login tokens.
- **bcryptjs** - Changes passwords into secure hashes before saving them.
- **Multer** - Reads uploaded files from requests.
- **cookie-parser** - Reads the login cookie.
- **CORS** - Allows the frontend to call the backend.
- **dotenv** - Loads values from `.env` files.

### Database

- **PostgreSQL** - Stores users, folders, files, and share links.
- **Neon serverless PostgreSQL** - Connects the backend to PostgreSQL through `@neondatabase/serverless`.

### Object Storage

- **S3-compatible object storage** - Stores the actual file data.
- **AWS SDK for S3** - Uploads, reads, and deletes objects.
- **S3 request presigner** - Creates temporary download and preview links.

### Deployment

- **Vercel configuration** - The project has `vercel.json` files for the frontend and backend.

## Project Structure

```text
drivea/
├── client/                  # React frontend
│   ├── public/              # Images and other public files
│   ├── src/
│   │   ├── assets/          # Icons, format helpers, and sample data
│   │   ├── components/      # Reusable UI parts
│   │   │   ├── auth/        # Protected route component
│   │   │   ├── files/       # File cards, preview, rename, move, and share
│   │   │   ├── folders/     # Folder card and create-folder form
│   │   │   ├── layout/      # Header, sidebar, and dashboard layout
│   │   │   └── ui/          # Buttons, dialogs, menus, inputs, and other UI parts
│   │   ├── config/api.js    # Axios API setup
│   │   ├── context/         # Shared app and login state
│   │   ├── hooks/useDrive.js # File and folder actions
│   │   ├── pages/           # Login, drive, shared, and trash pages
│   │   ├── App.jsx          # Frontend routes
│   │   └── main.jsx         # Frontend entry point
│   ├── package.json         # Frontend scripts and packages
│   └── vite.config.js       # Vite and Tailwind setup
├── server/                  # Node.js backend
│   ├── config/              # PostgreSQL and S3 settings
│   ├── controllers/         # Main API actions
│   ├── middleware/          # Login check and upload settings
│   ├── routes/              # API route definitions
│   ├── services/            # Storage and trash helper actions
│   ├── utils/s3Helper.js    # Object storage actions
│   ├── server.js            # Backend entry point
│   └── package.json         # Backend scripts and packages
└── README.md                # Project guide
```

## How to Run the Project

### 1. Requirements

You need:

- Node.js and npm
- A PostgreSQL database
- An S3-compatible object storage account
- The database and storage values shown below

### 2. Clone the Project

```bash
git clone https://github.com/Bhuvan-K1/drivea.git
cd drivea
```

### 3. Set Up the Frontend

Open a terminal in the project root:

```bash
cd client
npm install
```

Create `client/.env` and add the frontend variable shown in the Environment Variables section.

Start the frontend:

```bash
npm run dev
```

Vite normally opens the frontend at `http://localhost:5173`.

### 4. Set Up the Backend

Open a second terminal in the project root:

```bash
cd server
npm install
```

Create `server/.env` and add the backend values shown below.

Start the backend in development mode:

```bash
npm run dev
```

You can also start it without Nodemon:

```bash
npm start
```

The backend uses `http://localhost:3000` by default.

## Environment Variables

Do not commit real keys or passwords. Use safe placeholders in your local `.env` files.

### Frontend: `client/.env`

```env
VITE_BASE_URL=http://localhost:3000
```

- `VITE_BASE_URL` - The backend URL used by the frontend.

For a production build, you can place this value in `client/.env.production` or in your hosting service's environment settings.

### Backend: `server/.env`

```env
DATABASE_URL=postgresql://username:password@host/database
JWT_SECRET=replace-with-a-long-random-secret
NODE_ENV=development
PORT=3000
MAX_FILE_SIZE=104857600
MAX_STORAGE_PER_USER=1073741824
AWS_ENDPOINT_URL_S3=https://your-object-storage-endpoint.example.com
AWS_ACCESS_KEY_ID=your-access-key-id
AWS_SECRET_ACCESS_KEY=your-secret-access-key
AWS_REGION=your-region
AWS_S3_BUCKET=your-bucket-name
```

- `DATABASE_URL` - The PostgreSQL connection URL.
- `JWT_SECRET` - A long private text value used to sign login tokens.
- `NODE_ENV` - Set to `development` locally or `production` when deployed.
- `PORT` - The backend port. The code uses 3000 when this is not set.
- `MAX_FILE_SIZE` - Maximum size of one uploaded file in bytes. The default is 100 MB.
- `MAX_STORAGE_PER_USER` - Storage limit for a new user in bytes. The default is 1 GB.
- `AWS_ENDPOINT_URL_S3` - The endpoint URL for your S3-compatible object storage.
- `AWS_ACCESS_KEY_ID` - The access key for object storage.
- `AWS_SECRET_ACCESS_KEY` - The secret key for object storage.
- `AWS_REGION` - The object storage region.
- `AWS_S3_BUCKET` - The bucket name used to store files.

The server `.env` file also contains `ORIGINS`, but the current server code does not read it. It is not required.

## How the Project Works

1. The React frontend sends requests to the Express backend with Axios.
2. The backend uses a JWT cookie to identify the logged-in user.
3. PostgreSQL stores user data, folder records, file records, and share links.
4. When a file is uploaded, Multer reads the file in memory.
5. The backend sends the file to S3-compatible object storage.
6. The backend saves the file name, size, type, folder, owner, and storage key in PostgreSQL.
7. The backend adds the uploaded size to the user's storage use.
8. For preview or download, the backend creates a temporary signed URL.
9. When an item is deleted, it is first marked as trashed.
10. Permanent delete removes the object from storage, removes the database record, and lowers the user's storage use.
