import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './utils/seedFirebase' // Make seeding functions available in console
import './utils/seedAllRestaurants' // Make ALL restaurants seeding available
import './utils/seedAllRestaurantsSlowly' // Make slow seeding available (avoids rate limits)
import './utils/clearDatabase' // Make clear database function available in console
import './utils/clearAuthUsers' // Make auth cleanup function available
import './utils/clearAuthUsersSlowly' // Make slow auth cleanup function available
import './utils/completeReset' // Make complete reset function available
import './utils/forceReset' // Make force reset function available

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

