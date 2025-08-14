const { Navigation } = require("@/components/Navigation");
const { AuthProvider } = require("@/contexts/AuthContext");
const { Children } = require("react");

<html lang="en">
  <body>
    <AuthProvider>
      <Navigation />
      <main className="min-h-screen pt-2">
        {Children}
      </main>
    </AuthProvider>
  </body>
</html>