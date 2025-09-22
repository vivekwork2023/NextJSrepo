import './globals.css'
// since this is imported in the main layout file, this formatting will be applied across the application

export const metadata = {
  title: 'NextJS Course App',
  description: 'Your first NextJS app!',
};
// metadata is a reserved name

// We do not have a head tag, because all the data that goes into head is stored in the metadata

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

// Layout is where a page will be rendered