import styles from '../TransactionForm.module.css'

export default function CategoryFields({
    categories,
    subcategories,
    activeCategoryId,
    selectedCategory,
    onCategoryChange,
    initialSubcategoryId
}) {

    const defaultSubcategoryId = subcategories.some(
        subcategory => subcategory.id === initialSubcategoryId
    )
        ? initialSubcategoryId
        : subcategories[0]?.id ?? ''

    return (
        <>
            <fieldset  className={styles.item}>
                <label htmlFor="category">Category</label>

                <select 
                    id="category" 
                    name="categoryId"
                    value={activeCategoryId}
                    className={styles.category}
                    style={{ '--category-color': selectedCategory?.color }}
                    onChange={e => onCategoryChange(e.target.value)}
                    required 
                >

                    {categories.map(category => (
                        <option
                            key={category.id}
                            value={category.id}
                            className={styles.category}
                            style={{ '--category-color': category.color }}
                        >

                            {category.name}
                        </option>
                    ))}
                </select>
            </fieldset>

            <fieldset className={styles.item}>
                <label htmlFor="subcategory">Subcategory</label>

                <select
                    key={activeCategoryId}
                    id="subcategory"
                    name="subcategoryId"
                    defaultValue={defaultSubcategoryId}
                    disabled={!activeCategoryId || subcategories.length === 0}
                >
                    {subcategories.map(subcategory => (
                        <option
                            key={subcategory.id}
                            value={subcategory.id}
                        >

                            {subcategory.name}
                        </option>
                    ))}
                </select>
            </fieldset>
        </>
    )
}