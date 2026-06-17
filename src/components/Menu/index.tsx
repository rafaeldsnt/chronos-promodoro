import styles from './styles.module.css'

import { HistoryIcon, HomeIcon, MoonIcon, Settings2Icon, SunIcon} from 'lucide-react';
import { useEffect, useState } from 'react';

type AvailableThemes = 'dark' | 'light';


export function Menu(){
    const [theme, setTheme] = useState<AvailableThemes>(() => {
        const storageTheme = localStorage.getItem('theme');
        
        return storageTheme ? storageTheme as AvailableThemes : 'dark';
    });


    const nextThemeIcon = {
        dark: <SunIcon/>,
        light: <MoonIcon/>,
    }


    function handleThemeChange(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>){
        event.preventDefault();

        setTheme(prevTheme => {
            const newTheme = prevTheme === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
            return newTheme;
        });
        
        //
    
    }


    useEffect( () => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]) 


    return (
            <nav className={styles.menu}>
                <a className={styles.menulink} href='#' aria-label='Ir para a Home' title='Ir para a Home'>
                 <HomeIcon />
                </a>

                 <a className={styles.menulink} href='#' aria-label='Ver histórico' title='Ver histórico'>

                <HistoryIcon />
                </a>

                <a className={styles.menulink} href='#' aria-label='Ir para Configurações' title='Ir para Configurações'>

                <Settings2Icon />
                </a>

                 <a className={styles.menulink} href='#' aria-label='Mudar tema' title='Mudar tema' onClick={handleThemeChange}>

                {nextThemeIcon[theme]}

                </a>
            </nav>
        
    )
}