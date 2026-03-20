# Image Background Remover - Next.js Version

A modern image background removal tool built with Next.js 14, TypeScript, and Tailwind CSS, powered by Remove.bg API.

## 🚀 Features

- ⚡ **Fast & Modern** - Built with Next.js 14 App Router
- 🎨 **Beautiful UI** - Styled with Tailwind CSS
- 📱 **Responsive** - Works perfectly on all devices
- 🔒 **Secure** - No server storage, images processed in memory
- 🖼️ **Real-time Preview** - Side-by-side comparison
- ⚙️ **TypeScript** - Type-safe code

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: Remove.bg Background Removal API
- **Deployment**: Vercel (recommended) or any Node.js hosting

## 📦 Installation

1. **Clone the repository**
```bash
git clone https://github.com/haozhiweng/image-background-remover.git
cd image-background-remover
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
REMOVE_BG_API_KEY=your_remove_bg_api_key_here
```

Get your API key from [Remove.bg](https://www.remove.bg/api)

4. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
image-background-remover/
├── app/
│   ├── api/
│   │   └── remove-background/
│   │       └── route.ts         # API route for background removal
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                # Main page
├── public/                     # Static assets
├── .env.local                  # Environment variables (not in git)
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## 🎯 Usage

1. **Upload Image**
   - Drag and drop an image onto the upload area
   - Or click to select a file
   - Supported formats: JPG, PNG, WEBP
   - Maximum file size: 10MB

2. **Process**
   - The image is automatically processed using Remove.bg API
   - Progress is shown in real-time

3. **Preview & Download**
   - Compare original and processed images side-by-side
   - Download the processed image as PNG with transparent background

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/new)
3. Import your repository
4. Add environment variable: `REMOVE_BG_API_KEY`
5. Deploy!

### Deploy to Other Platforms

This is a standard Next.js application. You can deploy to:
- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **DigitalOcean App Platform**
- **Railway**
- **Render**

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `REMOVE_BG_API_KEY` | Your Remove.bg API key | Yes |

## 💰 Cost

- **Hosting**: Free on Vercel, Netlify, etc.
- **Remove.bg API**: [Pricing varies](https://www.remove.bg/pricing)
  - Free tier: 50 credits/month (1 credit = 1 image)
  - Pay-as-you-go: $0.20/image

## 📝 API Integration

This project uses the [Remove.bg API](https://www.remove.bg/api) for background removal. The API is called from a Next.js API route, keeping the API key secure on the server.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

- **Haozhi Weng** - [GitHub](https://github.com/haozhiweng)

## 🙏 Acknowledgments

- [Remove.bg](https://www.remove.bg/) for the amazing background removal API
- [Next.js](https://nextjs.org/) for the awesome framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
