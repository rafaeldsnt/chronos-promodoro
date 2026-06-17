import styles from './styles.module.css'

type DefaultInput = {
    id: string;
    labelText: string;
} & React.ComponentProps<'input'>


export function DefaultInput({id, labelText, type, ...rest}: DefaultInput) {

    return (
        <>
            <label htmlFor={id}>{labelText && 'Task'}</label>
            <input  className={styles.input} id={id} type={type}  {...rest} />
        </>
    )

}