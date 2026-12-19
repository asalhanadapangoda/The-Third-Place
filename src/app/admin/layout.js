export const metadata = {
  title: {
    default: "Admin Portal",
    template: "%s | The Third Place Admin",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminRootLayout({ children }) {
  return children;
}
