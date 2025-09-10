import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';

import Home from './Home';          
import Register from './Register';
import Login from './Login';
import HomePage from './HomePage';
import UserProfile from './UserProfile';
import CategoryHats from './CategoryHats';
import CategoryDresses from './CategoryDresses';
import CategoryHoodies from './CategoryHoodies';
import CategoryJackets from './CategoryJackets';
import CategoryShoes from './CategoryShoes';
import CategoryTrousers from './CategoryTrousers';
import CategoryTshirts from './CategoryTshirts';
import CategorySocks from './CategorySocks';
import CategoryShirts from './CategoryShirts';
import NotFound from './NotFound';
import UserList from './UserList';
import Fashionable from './Fashionable';

function App() {
  const isAuthenticated = () => localStorage.getItem('access_token') !== null;

  return (
    <Router>
      <Switch>
        {/* DOMYŚLNA STRONA: localhost:3000 */}
        <Route exact path="/" component={Home} />

        <Route path="/register" component={Register} />
        <Route path="/login" component={Login} />

        <Route
          path="/home"
          render={() => (isAuthenticated() ? <HomePage /> : <Redirect to="/login" />)}
        />

        <Route
          path="/UserProfile"
          render={() => (isAuthenticated() ? <UserProfile /> : <Redirect to="/login" />)}
        />

        <Route path="/CategoryHats" render={() => (isAuthenticated() ? <CategoryHats /> : <Redirect to="/login" />)} />
        <Route path="/CategoryDresses" render={() => (isAuthenticated() ? <CategoryDresses /> : <Redirect to="/login" />)} />
        <Route path="/CategoryHoodies" render={() => (isAuthenticated() ? <CategoryHoodies /> : <Redirect to="/login" />)} />
        <Route path="/CategoryJackets" render={() => (isAuthenticated() ? <CategoryJackets /> : <Redirect to="/login" />)} />
        <Route path="/CategoryShirts" render={() => (isAuthenticated() ? <CategoryShirts /> : <Redirect to="/login" />)} />
        <Route path="/CategoryShoes" render={() => (isAuthenticated() ? <CategoryShoes /> : <Redirect to="/login" />)} />
        <Route path="/CategorySocks" render={() => (isAuthenticated() ? <CategorySocks /> : <Redirect to="/login" />)} />
        <Route path="/CategoryTrousers" render={() => (isAuthenticated() ? <CategoryTrousers /> : <Redirect to="/login" />)} />
        <Route path="/CategoryTshirts" render={() => (isAuthenticated() ? <CategoryTshirts /> : <Redirect to="/login" />)} />

        <Route path="/Fashionable" render={() => (isAuthenticated() ? <Fashionable /> : <Redirect to="/login" />)} />
        <Route path="/admin/users" render={() => (isAuthenticated() ? <UserList /> : <Redirect to="/login" />)} />

        
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}

export default App;
