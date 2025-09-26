import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, Alert } from "react-native";
import { globalStyles } from '../styles/globalStyles';
import { ScrollView } from "react-native-web";

export default function Form() {
    console.log("Form component is rendering");
    // Pessoais
    const [name, setName] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [cpf, setCpf] = useState('');
    const [phone, setPhone] = useState('');
    const [cellphone, setCellphone] = useState('');

    // Responsáveis
    const [fatherName, setFatherName] = useState('');
    const [motherName, setMotherName] = useState('');

    // Endereço
    const [cep, setCep] = useState('');
    const [address, setAddress] = useState('');
    const [addNumber, setAddNumber] = useState('');
    // Complemento opcional
    const [complement, setComplement] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');

    // Informações pessoais
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Erros
    const [nameError, setNameError] = useState('');
    const [birthDateError, setBirthDateError] = useState('');
    const [cpfError, setCpfError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [cellphoneError, setCellphoneError] = useState('');
    const [fatherNameError, setFatherNameError] = useState('');
    const [motherNameError, setMotherNameError] = useState('');
    const [cepError, setCepError] = useState('');
    const [addressError, setAddressError] = useState('');
    const [addNumberError, setAddNumberError] = useState('');
    const [complementError, setComplementError] = useState('');
    const [cityError, setCityError] = useState('');
    const [stateError, setStateError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');

    // Expressões regulares para validação
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?: [A-Za-zÀ-ÖØ-öø-ÿ]+)+$/;
    const birthDateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
    const cpfRegex = /^(\d{3}\.\d{3}\.\d{3}-\d{2}|\d{11})$/;
    const phoneRegex = /^\(\d{2}\) \d{4}-\d{4}$/;
    const celphoneRegex = /^\(\d{2}\) 9\d{4}-\d{4}$/;
    const parentNameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?: [A-Za-zÀ-ÖØ-öø-ÿ]+)+$/;
    const cepRegex = /^\d{5}-?\d{3}$/;
    const cityRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ -][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;
    const stateRegex = /^[A-Z]{2}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    // Verificações
    const validateName = (text) => {
        if (!text.trim()) {
            setNameError("Name is required");
            return false;
        } else if (!nameRegex.test(text)) {
            setNameError("Invalid name");
            return false;
        } else {
            setNameError("");
            return true;
        }
    };

    const calculateAge = (birthDateStr) => {
        // Formato MM/DD/YYYY
        const [month, day, year] = birthDateStr.split('/').map(Number);
        const birth = new Date(year, month - 1, day);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    };

    const validateBirthDate = (text) => {
        if (!text.trim()) {
            setBirthDateError("Birthdate is required");
            return false;
        } else if (!birthDateRegex.test(text)) {
            setBirthDateError("Invalid birthdate format (MM/DD/YYYY)");
            return false;
        } else {
            const [month, day, year] = text.split('/').map(Number);
            const birth = new Date(year, month - 1, day);
            const today = new Date();
            const age = calculateAge(text);

            if (birth > today) {
                setBirthDateError("Birthdate cannot be in the future");
                return false;
            } else if (age > 120) {
                setBirthDateError("Age seems unrealistic");
                return false;
            } else {
                setBirthDateError("");
                return true;
            }
        }
    };

    function isValidCPF(cpf) {
        // Remove caracteres não numéricos
        cpf = cpf.replace(/[^\d]+/g, '');

        if (cpf.length !== 11) return false;

        // Elimina CPFs inválidos conhecidos
        if (/^(\d)\1+$/.test(cpf)) return false;

        let sum = 0;
        let rest;

        for (let i = 1; i <= 9; i++) {
            sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
        }

        rest = (sum * 10) % 11;
        if ((rest === 10) || (rest === 11)) rest = 0;
        if (rest !== parseInt(cpf.substring(9, 10))) return false;

        sum = 0;
        for (let i = 1; i <= 10; i++) {
            sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
        }
        rest = (sum * 10) % 11;
        if ((rest === 10) || (rest === 11)) rest = 0;
        if (rest !== parseInt(cpf.substring(10, 11))) return false;

        return true;
    }

    const validateCpf = (text) => {
        if (!text.trim()) {
            setCpfError("CPF is required");
            return false;
        } else if (!cpfRegex.test(text)) {
            setCpfError("Invalid CPF format. Expected XXX.XXX.XXX-XX or 11 digits");
            return false;
        } else if (!isValidCPF(text)) {
            setCpfError("Invalid CPF number");
            return false;
        } else {
            setCpfError("");
            return true;
        }
    };

    const validatePhone = (text) => {
        if (!text.trim()) {
            setPhoneError("Phone is required");
            return false;
        } else if (!phoneRegex.test(text)) {
            setPhoneError("Invalid phone format. Expected (XX) XXXX-XXXX");
            return false;
        } else {
            setPhoneError("");
            return true;
        }
    };

    const validateCellphone = (text) => {
        if (!text.trim()) {
            setCellphoneError("Cellphone is required");
            return false;
        } else if (!celphoneRegex.test(text)) {
            setCellphoneError("Invalid cellphone format. Expected (XX) 9XXXX-XXXX");
            return false;
        } else {
            setCellphoneError("");
            return true;
        }
    };

    const validateMotherName = (text) => {
        const age = calculateAge(birthDate);
        if (age < 18 && !text.trim()) {
            setMotherNameError("Mother's name is required for minors");
            return false;
        } else if (text && !parentNameRegex.test(text)) {
            setMotherNameError("Invalid mother's name");
            return false;
        } else {
            setMotherNameError("");
            return true;
        }
    };

    const validateFatherName = (text) => {
        const age = calculateAge(birthDate);
        if (age < 18 && !text.trim()) {
            setFatherNameError("Father's name is required for minors");
            return false;
        } else if (text && !parentNameRegex.test(text)) {
            setFatherNameError("Invalid father's name");
            return false;
        } else {
            setFatherNameError("");
            return true;
        }
    };

    const validateCep = (text) => {
        setCep(text);
        if (!text.trim()) {
            setCepError("CEP is required");
            return false;
        } else if (!cepRegex.test(text)) {
            setCepError("Invalid CEP code. Use the format 00000-000 or 00000000.");
            return false;
        } else {
            setCepError("");
            return true;
        }
    };

    const validateAddress = (text) => {
        if (!text.trim()) {
            setAddressError("Address is required");
            return false;
        } else {
            setAddressError("");
            return true;
        }
    };

    const validateAddNumber = (text) => {
        if (!text.trim()) {
            setAddNumberError("House number is required");
            return false;
        } else if (!/^\d+$/.test(text)) {
            setAddNumberError("House number must be numeric");
            return false;
        } else {
            setAddNumberError("");
            return true;
        }
    };

    const validateComplement = (text) => {
        // Opcional, sempre válido
        setComplementError("");
        return true;
    };

    const validateCity = (text) => {
        if (!text.trim()) {
            setCityError("City is required");
            return false;
        } else if (!cityRegex.test(text)) {
            setCityError("City must contain only letters");
            return false;
        } else {
            setCityError("");
            return true;
        }
    };

    const validateState = (text) => {
        const upperText = text.toUpperCase();
        setState(upperText);

        if (!upperText.trim()) {
            setStateError("State is required");
            return false;
        } else if (!stateRegex.test(upperText)) {
            setStateError("State must be 2 uppercase letters (UF)");
            return false;
        } else {
            setStateError("");
            return true;
        }
    };

    const validateEmail = (text) => {
        if (!text.trim()) {
            setEmailError("Email is required");
            return false;
        } else if (!emailRegex.test(text)) {
            setEmailError("Invalid email format");
            return false;
        } else {
            setEmailError("");
            return true;
        }
    };

    const validatePassword = (text) => {
        if (!text.trim()) {
            setPasswordError("Password is required");
            return false;
        } else if (!passwordRegex.test(text)) {
            setPasswordError("Password must be at least 8 characters, with uppercase, lowercase, number, and special character");
            return false;
        } else {
            setPasswordError("");
            return true;
        }
    };

    const validateConfirmPassword = (text) => {
        if (!text.trim()) {
            setConfirmPasswordError("Please confirm your password");
            return false;
        } else if (text !== password) {
            setConfirmPasswordError("Passwords do not match");
            return false;
        } else {
            setConfirmPasswordError("");
            return true;
        }
    };

    const validateForm = () => {
        let isValid = true;

        if (!validateName(name)) isValid = false;
        if (!validateBirthDate(birthDate)) isValid = false;
        if (!validateCpf(cpf)) isValid = false;
        if (!validatePhone(phone)) isValid = false;
        if (!validateCellphone(cellphone)) isValid = false;
        if (!validateMotherName(motherName)) isValid = false;
        if (!validateFatherName(fatherName)) isValid = false;
        if (!validateCep(cep)) isValid = false;
        if (!validateAddress(address)) isValid = false;
        if (!validateAddNumber(addNumber)) isValid = false;
        if (!validateComplement(complement)) isValid = false; // sempre true
        if (!validateCity(city)) isValid = false;
        if (!validateState(state)) isValid = false;
        if (!validateEmail(email)) isValid = false;
        if (!validatePassword(password)) isValid = false;
        if (!validateConfirmPassword(confirmPassword)) isValid = false;

        return isValid;
    }

    // Envio
    const handleSubmit = () => {
        if (validateForm()) {
            const age = calculateAge(birthDate);
            const data = {
                name,
                birthDate,
                age,
                cpf,
                phone,
                cellphone,
                fatherName: fatherName || null,
                motherName: motherName || null,
                cep,
                address,
                addNumber,
                complement,
                city,
                state,
                email,
            };
            console.log("Form data validated", data);
            Alert.alert("Success!", "Form sent");
            alert("Success!");

            // Limpeza
            setName("");
            setBirthDate("");
            setCpf("");
            setPhone("");
            setCellphone("");
            setFatherName("");
            setMotherName("");
            setCep("");
            setAddress("");
            setAddNumber("");
            setComplement("");
            setCity("");
            setState("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
        } else {
            Alert.alert("Error!", "Form not sent");
            alert("Unvalidated fields!");
        }
    };

    return (
        <ScrollView style={globalStyles.container}>

            <View style={globalStyles.scrollContent}>
                <Text style={globalStyles.title}>Simple Form</Text>

                <View style={globalStyles.inputContainer}>
                    <Text style={[globalStyles.title, globalStyles.mb]}>Personal Information</Text>
                    {/* Nome */}
                    <TextInput
                        style={[globalStyles.input, nameError && globalStyles.inputError]}
                        placeholder="First and last name"
                        value={name}
                        onChangeText={(text) => {
                            setName(text);
                            validateName(text);
                        }}
                    ></TextInput>
                    {nameError ? <Text style={globalStyles.errorText}>{nameError}</Text> : null}
                    {/* Nascimento */}
                    <TextInput
                        style={[globalStyles.input, birthDateError && globalStyles.inputError]}
                        placeholder="Birthdate (MM/DD/YYYY)"
                        value={birthDate}
                        onChangeText={(text) => {
                            setBirthDate(text);
                            validateBirthDate(text);
                        }}
                    ></TextInput>
                    {birthDateError ? <Text style={globalStyles.errorText}>{birthDateError}</Text> : null}
                    {/* CPF */}
                    <TextInput
                        style={[globalStyles.input, cpfError && globalStyles.inputError]}
                        placeholder="CPF (XXX.XXX.XXX-XX)"
                        value={cpf}
                        onChangeText={(text) => {
                            setCpf(text);
                            validateCpf(text);
                        }}
                    />
                    {cpfError ? <Text style={globalStyles.errorText}>{cpfError}</Text> : null}

                    {/* Phone */}
                    <TextInput
                        style={[globalStyles.input, phoneError && globalStyles.inputError]}
                        placeholder="Phone (XX) XXXX-XXXX"
                        value={phone}
                        onChangeText={(text) => {
                            setPhone(text);
                            validatePhone(text);
                        }}
                        keyboardType="phone-pad"
                    />
                    {phoneError ? <Text style={globalStyles.errorText}>{phoneError}</Text> : null}

                    {/* Cellphone */}
                    <TextInput
                        style={[globalStyles.input, cellphoneError && globalStyles.inputError]}
                        placeholder="Cellphone (XX) 9XXXX-XXXX"
                        value={cellphone}
                        onChangeText={(text) => {
                            setCellphone(text);
                            validateCellphone(text);
                        }}
                        keyboardType="phone-pad"
                    />
                    {cellphoneError ? <Text style={globalStyles.errorText}>{cellphoneError}</Text> : null}

                    {/* Nome da mãe */}
                    <TextInput
                        style={[globalStyles.input, motherNameError && globalStyles.inputError]}
                        placeholder="Mother's first and last name"
                        value={motherName}
                        onChangeText={(text) => {
                            setMotherName(text);
                            validateMotherName(text);
                        }}
                    />
                    {motherNameError ? <Text style={globalStyles.errorText}>{motherNameError}</Text> : null}

                    {/* Nome do pai */}
                    <TextInput
                        style={[globalStyles.input, globalStyles.mb, fatherNameError && globalStyles.inputError]}
                        placeholder="Father's first and last name"
                        value={fatherName}
                        onChangeText={(text) => {
                            setFatherName(text);
                            validateFatherName(text);
                        }}
                    />
                    {fatherNameError ? <Text style={globalStyles.errorText}>{fatherNameError}</Text> : null}
                </View>
                <View>
                    <Text style={globalStyles.title}>Address Information</Text>
                    {/* CEP */}
                    <TextInput
                        style={[globalStyles.input, cepError && globalStyles.inputError]}
                        placeholder="CEP (XXXXX-XXX)"
                        value={cep}
                        onChangeText={validateCep}
                    />
                    {cepError ? <Text style={globalStyles.errorText}>{cepError}</Text> : null}

                    {/* Endereço */}
                    <TextInput
                        style={[globalStyles.input, addressError && globalStyles.inputError]}
                        placeholder="Address"
                        value={address}
                        onChangeText={(text) => {
                            setAddress(text);
                            setAddressError(text ? '' : 'Address is required.');
                        }}
                    />
                    {addressError ? <Text style={globalStyles.errorText}>{addressError}</Text> : null}

                    {/* Número */}
                    <TextInput
                        style={[globalStyles.input, addNumberError && globalStyles.inputError]}
                        placeholder="Address number"
                        value={addNumber}
                        keyboardType="numeric"
                        onChangeText={(text) => {
                            setAddNumber(text);
                            setAddNumberError(text ? '' : 'Address number is required.');
                        }}
                    />
                    {addNumberError ? <Text style={globalStyles.errorText}>{addNumberError}</Text> : null}

                    {/* Complemento */}
                    <TextInput
                        style={globalStyles.input}
                        placeholder="Complement"
                        value={complement}
                        onChangeText={(text) => {
                            setComplement(text);
                            setComplementError('');
                        }}
                    />
                    {complementError ? <Text style={globalStyles.errorText}>{complementError}</Text> : null}

                    {/* Cidade */}
                    <TextInput
                        style={[globalStyles.input, cityError && globalStyles.inputError]}
                        placeholder="City"
                        value={city}
                        onChangeText={(text) => {
                            setCity(text);
                            setCityError(text ? '' : 'City is required.');
                        }}
                    />
                    {cityError ? <Text style={globalStyles.errorText}>{cityError}</Text> : null}

                    {/* Estado */}
                    <TextInput
                        style={[globalStyles.input, globalStyles.mb, stateError ? globalStyles.inputError : null]}
                        placeholder="State (UF)"
                        maxLength={2}
                        autoCapitalize="characters"
                        value={state}
                        onChangeText={(text) => {
                            setState(text.toUpperCase());
                            setStateError(text ? '' : 'State is required.');
                        }}
                    />
                    {stateError ? <Text style={globalStyles.errorText}>{stateError}</Text> : null}

                </View>
                <View>
                    <Text style={globalStyles.title}>Account Information</Text>
                    {/* E-mail */}
                    <TextInput
                        style={[globalStyles.input, emailError && globalStyles.inputError]}
                        placeholder="Email"
                        value={email}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        onChangeText={(text) => {
                            setEmail(text);
                            validateEmail(text);
                        }}
                    />
                    {emailError ? <Text style={globalStyles.errorText}>{emailError}</Text> : null}

                    {/* Senha */}
                    <TextInput
                        style={[globalStyles.input, passwordError && globalStyles.inputError]}
                        placeholder="Password"
                        value={password}
                        secureTextEntry
                        onChangeText={(text) => {
                            setPassword(text);
                            validatePassword(text);
                        }}
                    />
                    {passwordError ? <Text style={globalStyles.errorText}>{passwordError}</Text> : null}

                    {/* Confirmação de senha */}
                    <TextInput
                        style={[globalStyles.input, confirmPasswordError && globalStyles.inputError]}
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        secureTextEntry
                        onChangeText={(text) => {
                            setConfirmPassword(text);
                            validateConfirmPassword(text);
                        }}
                    />
                    {confirmPasswordError ? <Text style={globalStyles.errorText}>{confirmPasswordError}</Text> : null}
                </View>

                <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
                    <Text style={globalStyles.buttonText}>Send</Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
    )
}