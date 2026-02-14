// 1

class Circle {
    constructor(radius) {
        this._radius = radius;
    }

    get radius() {
        return this._radius;
    }

    set radius(value) {
        this._radius = value;
    }

    get diameter() {
        return this._radius * 2;
    }

    getArea() {
        return Math.PI * this._radius * this._radius;
    }

    getLength() {
        return 2 * Math.PI * this._radius;
    }
}


const circle = new Circle(5);
console.log(circle.radius);
console.log(circle.diameter);
console.log(circle.getArea());
console.log(circle.getLength());

// 2

class HtmlElement {
    constructor(tagName, selfClosing = false, textContent = "") {
        this.tagName = tagName;
        this.selfClosing = selfClosing;
        this.textContent = textContent;
        this.attributes = [];
        this.styles = [];
        this.children = [];
    }

    setAttribute(name, value) {
        this.attributes.push({ name, value });
    }

    setStyle(name, value) {
        this.styles.push({ name, value });
    }

    appendChild(element) {
        this.children.push(element);
    }

    prependChild(element) {
        this.children.unshift(element);
    }

    getHtml() {
        let attrs = this.attributes
            .map(a => `${a.name}="${a.value}"`)
            .join(" ");

        let styles = this.styles
            .map(s => `${s.name}: ${s.value};`)
            .join(" ");

        let attrStr = attrs ? " " + attrs : "";
        let styleStr = styles ? ` style="${styles}"` : "";

        if (this.selfClosing) {
            return `<${this.tagName}${attrStr}${styleStr}>`;
        }

        let innerHtml = this.textContent;
        this.children.forEach(c => innerHtml += c.getHtml());

        return `<${this.tagName}${attrStr}${styleStr}>${innerHtml}</${this.tagName}>`;
    }
}

// 3
class CssClass {
    constructor(name) {
        this.name = name;
        this.styles = [];
    }

    setStyle(property, value) {
        this.styles.push({ property, value });
    }

    removeStyle(property) {
        this.styles = this.styles.filter(s => s.property !== property);
    }

    getCss() {
        let css = this.styles
            .map(s => `    ${s.property}: ${s.value};`)
            .join("\n");

        return `.${this.name} {\n${css}\n}`;
    }
}

// 4

class HtmlBlock {
    constructor(root) {
        this.styles = [];
        this.root = root;
    }

    addStyle(cssClass) {
        this.styles.push(cssClass);
    }

    getCode() {
        let result = "<style>\n";
        this.styles.forEach(s => result += s.getCss() + "\n");
        result += "</style>\n";
        result += this.root.getHtml();
        return result;
    }
}



const wrapper = new HtmlElement("div");
wrapper.setAttribute("id", "wrapper");
wrapper.setAttribute("class", "wrap");

function createBlock() {
    const block = new HtmlElement("div");
    block.setAttribute("class", "block");

    const h3 = new HtmlElement("h3", false, "What is Lorem Ipsum?");

    const img = new HtmlElement("img", true);
    img.setAttribute("src", "lipsum.jpg");
    img.setAttribute("alt", "Lorem Ipsum");
    img.setAttribute("class", "img");

    const p = new HtmlElement(
        "p",
        false,
        `"Lorem Ipsum is simply dummy text of the printing and typesetting industry. `
    );
    p.setAttribute("class", "text");

    const a = new HtmlElement("a", false, "More...");
    a.setAttribute("href", "https://www.lipsum.com/");
    a.setAttribute("target", "_blank");

    p.appendChild(a);

    block.appendChild(h3);
    block.appendChild(img);
    block.appendChild(p);

    return block;
}

wrapper.appendChild(createBlock());
wrapper.appendChild(createBlock());

const htmlBlock = new HtmlBlock(wrapper);


document.write(htmlBlock.getCode());
