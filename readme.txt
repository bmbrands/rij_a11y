so setup:

# 1. package.json aanmaken (in de projectmap)
npm init -y

# 2. React en React Router
npm install react react-dom react-router-dom

# 3. Babel (zet JSX en moderne JS om)
npm install --save-dev @babel/core @babel/preset-env @babel/preset-react babel-loader

# 4. webpack en de dev-server
npm install --save-dev webpack webpack-cli webpack-dev-server html-webpack-plugin

# 5. Loaders voor CSS en bestanden (afbeeldingen, .vtt)
npm install --save-dev style-loader css-loader
