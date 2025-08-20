import logo from './logo.svg';
import './App.css';
import ChildClass from './components/ChildClass';
import ChildFun from './components/ChildFun';
import ClassState from './components/ClassState';
import Funstate from './components/Funstate';
import Header from './components/Header';
import Update from './components/Update';
import Child from './components/Child'; 
import Container from './components/Container';
import Counter from './components/Counter';
import Student from './components/Student';
import Skills from './components/Skills';
import FormInput from './components/FormInput';
import LoginForm from './components/LoginForm';
import PasswordVisibility from './components/PasswordVisibility';
import WIFICheck from './components/WIFICheck';
import ChangeState from './components/ChangeState';
import InputValue from './components/InputValue';

import QuizApp from './components/Apps/QuizApp';
import MovieApp from './components/Apps/MovieApp';




function App() {
  //const arr = ["HTML",", ", "CSS",", " ,"JavaScript"]
  return (
    <div className="App">
     {/*<Funstate />
      <ClassState />
      <ChildClass text={"1st value"} />
      <ChildClass text={"2nd value"} />
      <ChildFun greeting={"Hello Sandy"} quote={"Good Morning"}
      <Header favcol="Yellow" /> 
      proverb={"evening proverb"} /> 
      <Header />  
      
      <Update /> 
      <Child />
      <Container />
      <Counter /> 
      <Student
      firstName= "Jhon"
      lastName="Doe"
      email="john@example.com"
      />

      <Student
      firstName= "Ramesh"
      lastName="Fadatare"
      email="ramesh@example.com"
      />

      <Skills data={arr} /> 

      <FormInput />
      <LoginForm />
      <PasswordVisibility /> 

      <WIFICheck />
      <ChangeState />
      <InputValue />
      

      <QuizApp />*/}
      <MovieApp />
    </div>
  );
}

export default App;
