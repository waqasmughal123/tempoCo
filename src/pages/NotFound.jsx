import Button from '../components/Button'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-red-600 mb-4">404</div>
          <div className="text-6xl mb-4">🔍</div>
        </div>
        
        {/* Error Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Sorry, we couldn't find the page you're looking for. 
          It might have been moved, deleted, or you entered the wrong URL.
        </p>
        
        {/* Action Buttons */}
        <div className="space-y-4">
          <Button 
            size="large" 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold rounded-lg w-full"
            onClick={() => window.history.back()}
          >
            Go Back
          </Button>
          <Button 
            size="large" 
            className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-8 py-4 text-lg font-semibold rounded-lg w-full"
            onClick={() => window.location.href = '/'}
          >
            Go Home
          </Button>
        </div>
        
        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Popular Pages
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <a 
              href="/about" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              About Us
            </a>
            <a 
              href="/support" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Get Support
            </a>
            <a 
              href="/tempo-tech" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Tempo Tech
            </a>
            <a 
              href="/success-stories" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Success Stories
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
