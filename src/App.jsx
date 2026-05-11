// import './App.css'
import Basic from './components/Basic' 
import Math from './components/Maths'
import Styles from './components/Styles'
import States from './components/States' 
import UseStateHook from './components/UseStateHook'  
import UseEffectHook from './components/UseEffectHook'    
import { UserContext, ThemeContext ,NameContext} from './UserContext'
import UseContextHook from './components/UseContextHook'
import UseRefHook from './components/UseRefHook'
import UseReducerHook from './components/UseReducerHook'
import  FormReducer from './components/UseReducerForm'
// import { useState } from 'react'
import UseCallbackHook from './components/UseCallbackHook'
import UseMemoHook from './components/UseMemoHook'
import UseLayoutEffect from './components/UseLayoutEffect'
import UseCounters from './components/UseCounters'
import EventHandling from './components/EventHandling'
import ReactForm from './components/ReactForm'
import Validationform from './components/Validationform'
import Formicform from './components/Formicform'
import List from './components/List'
import PropsParent from './components/propsParent'
import Login from './components/Login'
import ApiHandling from './components/ApiHandling'
import Crud from './components/Crud'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'
import {Routes,Route} from 'react-router-dom'
import Navigation from './components/Navigation'
import ReduxCounter from './components/ReduxCounter'
import UserMain from './components/UserMain'
import HomePage from './components/HomePage'
function App() {
  // const [theme,setTheme]=useState("dark")
  // const [name,setName]=useState(null)  
  return (
    <>
    {/* <Basic/>
    <Basic/>
    <Math/>
    <Styles/>
    <States/>
    <UseStateHook/>
    <UseEffectHook/>
   <UserContext.Provider value="dev">
      <ThemeContext.Provider value={[theme, setTheme]}>
      <NameContext.Provider value={[name, setName]}>

        <UseContextHook />
      </NameContext.Provider>
      </ThemeContext.Provider>
    </UserContext.Provider>
    <UseRefHook/>
    <UseReducerHook/>
    <FormReducer/>
    <UseCallbackHook/>
    <UseMemoHook/>
    <UseLayoutEffect/>
    <UseCounters/>
    <EventHandling/>
    <ReactForm/>
    <Validationform/>
    <Formicform/>
    <List/>
    <PropsParent/>
    <Login/>
    <ApiHandling/>
    <Crud/>
    <Auth/>
    <Dashboard/> */
    <HomePage/>
    }
<Routes>
  <Route path="/" element={<Navigation/>}/>
  <Route path="/auth" element={<Auth/>}/>
  <Route path="/crud" element={<Crud/>}/>
  <Route path="/redux" element={<ReduxCounter/>}/>
  <Route path="/users" element={<UserMain/>}/>
</Routes>


       </>
  )
}

export default App
