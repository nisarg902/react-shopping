import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import NetflixHeaderComponents from './components/NetflixHeaderComponents';
import 'bootstrap/dist/css/bootstrap.min.css';
import NetflixIndexComponents  from './components/NetflixIndexComponents';
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css';
import LoginComponent from './components/LoginComponent';
import App from './App';
import Event from './components/Event';
import  DataBindingComponents  from './components/DataBindingComponents';
import DataBinding from './components/DataBinding';
import StateComponent from './components/StateComponent'
import Hello from './components/Hello';
import ShoppingComponent from './components/ShoppingComponent';
import EventBindingComponent from './components/EventBindingComponent';
import FormComponents from './components/formComponents';
import NetflixRegisterComponents from './components/NetflixRegisterComponents';
import EventBinding from './components/EventBinding';
import TwoWayBinding from './components/TwoWayBinding';
import FormikValidation from './components/FormikValidation';
import YupValidation from './components/yupValidation';
import YupComponents from './components/YupComponents';
import SingleSourceForm from './components/SingleSourceForm';
import ReactHookDemo from './components/ReactHookDemo';
import ContextDemo from './components/ContextDemo';
import { CookiesProvider } from 'react-cookie';
import UserLogin from './components/UserLogin';
import Counter from './components/Counter';
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
<Counter/>
  </React.StrictMode>
); 
