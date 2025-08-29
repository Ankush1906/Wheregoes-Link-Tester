import React, { useState } from 'react';

// This component handles the URL input, redirect tracing, and display of results.
// It uses fetch() with redirect: 'manual' to trace the chain recursively.
const RedirectTracer = () => {
  const [url, setUrl] = useState(''); // State for the input URL
  const [redirectChain, setRedirectChain] = useState([]); // State for the redirect chain (array of URLs)
  const [finalDestination, setFinalDestination] = useState(''); // State for the final URL
  const [error, setError] = useState(''); // State for any errors

  // Function to trace redirects recursively
  const traceRedirects = async (currentUrl, chain = []) => {
    try {
      // Add current URL to the chain
      chain.push(currentUrl);

      // Fetch with redirect: 'manual' to detect redirects without following automatically
      const response = await fetch(currentUrl, {
        method: 'HEAD', // Use HEAD to avoid downloading full body, just headers
        redirect: 'manual', // Manual mode to get redirect info
      });

      // If it's a redirect (3xx status), follow the Location header recursively
      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (location) {
          // Recurse with the new location
          return traceRedirects(location, chain);
        } else {
          throw new Error('Redirect detected but no Location header found.');
        }
      }

      // If no redirect, this is the final destination
      return { chain, final: currentUrl };
    } catch (err) {
      // Handle errors like network issues or invalid URLs
      setError(`Error tracing URL: ${err.message}`);
      return { chain: [], final: '' };
    }
  };

  // Handler for the "Trace" button
  const handleTrace = async () => {
    setRedirectChain([]); // Reset previous results
    setFinalDestination('');
    setError('');

    if (!url) {
      setError('Please enter a valid URL.');
      return;
    }

    // Ensure URL has protocol (http/https) if missing
    const formattedUrl = url.startsWith('http') ? url : `https://${url}`;

    // Trace the redirects
    const { chain, final } = await traceRedirects(formattedUrl);
    setRedirectChain(chain);
    setFinalDestination(final);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter URL (e.g., http://bit.ly/example)"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button onClick={handleTrace}>Trace Redirects</button>
      {error && <p className="error">{error}</p>}
      {redirectChain.length > 0 && (
        <div>
          <h3>Redirect Chain:</h3>
          <ul>
            {redirectChain.map((link, index) => (
              <li key={index}>
                {index + 1}: <a href={link} target="_blank" rel="noopener noreferrer">{link}</a>
              </li>
            ))}
          </ul>
          <p className="final-destination">
            Final Destination: <a href={finalDestination} target="_blank" rel="noopener noreferrer">{finalDestination}</a>
          </p>
        </div>
      )}
    </div>
  );
};

export default RedirectTracer;