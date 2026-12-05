import { createGlobalStyle, styled } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: 'Roboto', sans-serif;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background-color: #9aa6dc;
    }
`;

export const SForm = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 700px;
  width: 90vw;
  padding: 40px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
  margin-bottom: 20px;

  label {
    color: #555;
    font-size: 14px;
    margin-bottom: 5px;
  }
`;

export const STitle = styled.h1`
  color: #6d6bc8;
  font-size: 24px;
  margin-bottom: 20px;
  text-align: center;
`;

export const SError = styled.div`
  color: red;
  font-size: 14px;
  margin-bottom: 10px;
  text-align: center;
  font-weight: bold;
`;

export const SInput = styled.input`
  padding: 10px;
  margin-bottom: 20px;
  border: 1px solid #ccc;
  border-radius: 15px;
  &:focus {
    outline: none;
    border-color: #6d6bc8;
  }
  background-color: #f9f9f9;
`;

export const STextArea = styled.textarea`
  min-height: 100px;
  max-height: 300px;
  padding: 10px;
  margin-bottom: 20px;
  border: 1px solid #ccc;
  border-radius: 15px;
  &:focus {
    outline: none;
    border-color: #6d6bc8;
  }
  background-color: #f9f9f9;
`;

export const SFieldSet = styled.fieldset`
  border: 1px solid #ccc;
  border-radius: 15px;
  margin-bottom: 20px;
  padding: 10px;
  legend {
    color: #555;
    font-size: 14px;
    margin-bottom: 5px;
    padding: 0 5px;
  }
`;

export const SInputRadio = styled.input`
  margin-right: 5px;
  margin-left: 10px;
`;

export const SButton = styled.button<{ fontColor: string; backgroundColor: string; center: boolean }>`
  padding: 10px;
  background-color: ${(props) => props.backgroundColor};
  color: ${(props) => props.fontColor};
  font-weight: bold;
  font-size: 14px;
  border: 1px solid #6d6bc8;
  border-radius: 5px;
  cursor: pointer;
  ${(props) => (props.center ? "display: block; margin: 0 auto;" : "")}
  &:hover {
    opacity: 0.8;
  }
`;
