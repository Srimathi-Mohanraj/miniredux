import { configureStore } from '@reduxjs/toolkit'

const store = configureStore({
    reducer: {
        counter: function (count = 10, actions) {

            if (actions.type === 'INC') {
                return count= count+1
            }
            if(actions.type === 'DEC'){
                return count = count-1
            }
            return count
        }
    }
})

export default store