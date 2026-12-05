"use client";

import React, { useState } from "react";
import {
  GlobalStyle,
  SButton,
  SError,
  SFieldSet,
  SForm,
  SInput,
  SInputRadio,
  STextArea,
  STitle,
} from "./StyledComponents";

function Home() {
  const [state, setState] = useState({
    name: "",
    email: "",
    gender: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!state.name) {
      setError("Nome ausente!");
      return;
    }

    if (!state.email) {
      setError("E-Mail ausente!");
      return;
    }

    if (!state.gender) {
      setError("Sexo ausente!");
      return;
    }

    if (!state.message) {
      setError("Mensagem ausente!");
      return;
    }

    window.alert("Formulário Validado!");

    console.log("Formulário enviado com sucesso:", state);
    setError("");
  };

  const setPartOfState = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <>
      <GlobalStyle />

      <SForm onSubmit={(e) => handleSubmit(e)}>
        <STitle>Formulário de Contato</STitle>
        <SError>
          <p> {error} </p>
        </SError>

        <label htmlFor="name">Nome</label>
        <SInput type="text" name="name" value={state.name} onChange={(e) => setPartOfState(e)} />

        <label htmlFor="email">E-Mail</label>
        <SInput type="email" name="email" value={state.email} onChange={(e) => setPartOfState(e)} />

        <SFieldSet>
          <legend>Sexo</legend>

          <label>
            <SInputRadio
              type="radio"
              value="female"
              name="gender"
              checked={state.gender === "female"}
              onChange={(e) => setPartOfState(e)}
            />
            Feminino
          </label>

          <label>
            <SInputRadio
              type="radio"
              value="male"
              name="gender"
              checked={state.gender === "male"}
              onChange={(e) => setPartOfState(e)}
            />
            Masculino
          </label>
        </SFieldSet>

        <label htmlFor="message">Mensagem</label>
        <STextArea name="message" value={state.message} onChange={(e) => setPartOfState(e)} />

        <SButton fontColor="#6d6bc8" backgroundColor="#9aa6dc" center={true} type="submit">
          {" "}
          Enviar Mensagem{" "}
        </SButton>
      </SForm>
    </>
  );
}

export default Home;
