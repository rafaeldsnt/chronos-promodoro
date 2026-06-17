

import {Cycles} from '../Cycles';
import { DefaultButton } from '../DefaulButton';    
import { DefaultInput } from '../DefaultInput';    
import {  PlayCircleIcon } from 'lucide-react';

export function MainForm(){
  return (
    <div>
        <form className='form'>

                        <div className='formRow'>
                                <DefaultInput placeholder='Digite algo' labelText='Task' id='meuInput' type='text'/>
                        </div>

                         <div className='formRow'>
                                <p>Lorem blá blá blá blá</p>
                        </div>

                        
                         <div className='formRow'>
                                <Cycles></Cycles>
                        </div>

                        <div className='formRow'>
                                <DefaultButton icon={<PlayCircleIcon/>} color='green'/>
                        </div>
                </form>
    </div>
  )
}

