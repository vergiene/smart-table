import {cloneTemplate} from "../lib/utils.js";

/**
 * Инициализирует таблицу и вызывает коллбэк при любых изменениях и нажатиях на кнопки
 *
 * @param {Object} settings
 * @param {(action: HTMLButtonElement | undefined) => void} onAction
 * @returns {{container: Node, elements: *, render: render}}
 */
export function initTable(settings, onAction) {
    const {tableTemplate, rowTemplate, before, after} = settings;
    const root = cloneTemplate(tableTemplate);

    addTemplate(before.reverse(), root, element => root.container.prepend(element));
    addTemplate(after, root, element => root.container.append(element));

    root.container.addEventListener('change', () => {onAction()});

    root.container.addEventListener('reset', () => {setTimeout(onAction, 100);});

    root.container.addEventListener('submit', (e) => {
        e.preventDefault();
        onAction(e.submitter);
    })

    const render = (data) => {
        const nextRows = data.map(item => {
            const row = cloneTemplate(rowTemplate)
            Object.keys(item).forEach(key => {
                if (row.elements[key]) {
                    row.elements[key].textContent = item[key];
                }
            });
            return row.container;
        });
        root.elements.rows.replaceChildren(...nextRows);
    }

    return {...root, render};
}

function addTemplate(arr, root, insertFn) {
    arr.forEach(subName => {
        root[subName] = cloneTemplate(subName);
        insertFn(root[subName].container);
    });
}
