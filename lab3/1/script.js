const checkvalidationData = (userData) => {
    let errors = []
    
    if (!userData.firstname) {
        errors.push('กรุณาใส่ ชื่อ')
    } else if (userData.firstname.length < 2 || userData.firstname.length > 20) {
        errors.push('ชื่อ ต้องเป็นตัวอักษร ความยาวระหว่าง 2-20 ตัวอักษร')
    }

    if (!userData.username) {
        errors.push('กรุณาใส่username')
    } else if (userData.address.length <= 5) {
        errors.push('username ความยาวไม่ต่ำกว่า 5 ตัวอักษร')
        console.log(userData.address)
        console.log(userData.district.length)
    }

    if (!userData.phone) {
        errors.push('กรุณาใส่เบอร์โทร')
    } else if (userData.phone.length != 10){
        errors.push('เบอร์โทรต้องเป็นตัวเลข จำนวน 10 หลัก')
    }

    return errors
}

function validationForm() {
    let citizenDom = document.querySelector('input[name=citizen]');
    let prefixDom = document.querySelector('select[name=prefix]')
    let firstNameDom = document.querySelector('input[name=firstname');
    let lastNameDom = document.querySelector('input[name=lastname]');
    let addressDom = document.querySelector('textarea[class=address]');
    let districtDom = document.querySelector('input[name=district]');
    let subDistrictDom = document.querySelector('input[name=subdistrict]');
    let provinceDom = document.querySelector('select[class=province]');
    let postCodeDom = document.querySelector('input[name=postcode]');
    let messageDom = document.querySelector('.message')

    try {
        let validationData = {
            citizen : citizenDom.value,
            prefix : prefixDom.value,
            firstname : firstNameDom.value,
            lastname : lastNameDom.value,
            address : addressDom.value,
            district : districtDom.value,
            subdistrict : subDistrictDom.value,
            province : provinceDom.value,
            postcode : postCodeDom.value
        }

        const errors = checkvalidationData(validationData)

        if (errors.length > 0) {
            throw {
                message : 'Invalid data',
                errors : errors
            }
        } else {
            messageDom.innerText = 'Valid data'
            messageDom.className = 'message success'
            console.log(validationData);
        }


    } catch (error) {
        console.log('error message', error.message)
        console.log('error', error.errors)

        let errorMessageData  = '<div>'
        errorMessageData += `<div> ${error.message} </div>`
        errorMessageData += '<ul>'
        for (let i = 0; i < error.errors.length ; i++) {
            errorMessageData += `<li> ${error.errors[i]}</li>`
        }
        errorMessageData += '</ul>'
        errorMessageData += '</div>'

        messageDom.innerHTML = errorMessageData
        messageDom.className = 'message error'
    }
}