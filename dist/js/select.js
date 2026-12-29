/**
 * NanoUI 下拉选择
 * 渐进增强原生 select[data-select]：原生控件保留在 DOM 中，表单提交与 change 事件照常工作，
 * 由脚本在外部生成触发器与浮层，实现展开、选项高亮、点击选中与键盘操作。
 */
(function () {
    'use strict';

    var instances = [];

    function enhance(select) {
        var wrap = document.createElement('div');
        wrap.className = 'i-select';
        select.parentNode.insertBefore(wrap, select);
        wrap.appendChild(select);

        var trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'i-select-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');
        if (select.disabled) trigger.disabled = true;

        var text = document.createElement('span');
        text.className = 'i-select-text';
        trigger.appendChild(text);

        var arrow = document.createElement('i');
        arrow.className = 'i-select-arrow';
        trigger.appendChild(arrow);

        var panel = document.createElement('div');
        panel.className = 'i-select-panel';
        panel.setAttribute('role', 'listbox');

        var items = [];
        var instance;

        function isOpen() {
            return wrap.classList.contains('is-open');
        }

        function setActive(index, scroll) {
            items.forEach(function (item, i) {
                item.el.classList.toggle('is-active', i === index);
            });
            if (scroll && items[index]) {
                items[index].el.scrollIntoView({ block: 'nearest' });
            }
        }

        function activeIndex() {
            for (var i = 0; i < items.length; i++) {
                if (items[i].el.classList.contains('is-active')) return i;
            }
            return -1;
        }

        function sync() {
            var opt = select.options[select.selectedIndex];
            var placeholder = select.getAttribute('data-placeholder');
            var empty = !select.value;
            text.textContent = (empty && placeholder) ? placeholder : (opt ? opt.text : '');
            text.classList.toggle('is-placeholder', empty);
            items.forEach(function (item) {
                item.el.classList.toggle('is-selected', item.opt.selected);
                item.el.setAttribute('aria-selected', item.opt.selected ? 'true' : 'false');
            });
        }

        function close() {
            wrap.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
            items.forEach(function (item) {
                item.el.classList.remove('is-active');
            });
        }

        function open() {
            if (trigger.disabled) return;
            instances.forEach(function (api) {
                if (api !== instance) api.close();
            });
            wrap.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            if (select.selectedIndex > -1) setActive(select.selectedIndex, true);
        }

        function pick(index) {
            var item = items[index];
            if (!item || item.opt.disabled) return;
            select.value = item.opt.value;
            // 冒泡出去，兼容外部监听 change 的旧代码
            select.dispatchEvent(new Event('change', { bubbles: true }));
            close();
            trigger.focus();
        }

        Array.prototype.forEach.call(select.options, function (opt, index) {
            var el = document.createElement('div');
            el.className = 'i-select-option';
            el.setAttribute('role', 'option');
            el.textContent = opt.text;
            if (opt.disabled) el.classList.add('is-disabled');
            el.addEventListener('mouseenter', function () {
                if (!opt.disabled) setActive(index);
            });
            el.addEventListener('click', function () {
                pick(index);
            });
            panel.appendChild(el);
            items.push({ el: el, opt: opt });
        });

        trigger.addEventListener('click', function () {
            if (isOpen()) close(); else open();
        });

        trigger.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!isOpen()) { open(); return; }
                var step = e.key === 'ArrowDown' ? 1 : -1;
                var next = Math.max(0, Math.min(items.length - 1, activeIndex() + step));
                setActive(next, true);
            } else if (e.key === 'Enter' && isOpen()) {
                e.preventDefault();
                pick(activeIndex());
            } else if (e.key === 'Escape' || e.key === 'Tab') {
                close();
            }
        });

        select.addEventListener('change', sync);

        wrap.appendChild(trigger);
        wrap.appendChild(panel);

        instance = { el: wrap, close: close, sync: sync };
        instances.push(instance);
        sync();
    }

    // 点击外部关闭
    document.addEventListener('click', function (e) {
        instances.forEach(function (api) {
            if (!api.el.contains(e.target)) api.close();
        });
    });

    function init() {
        var list = document.querySelectorAll('select[data-select]:not([multiple])');
        Array.prototype.forEach.call(list, function (select) {
            if (!select.parentNode.classList.contains('i-select')) enhance(select);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
