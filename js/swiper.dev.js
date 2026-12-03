(function (t, e) {
	"use strict";
	if (t) {
		void 0 === t.prototype ? (t.SimSwiper = e, SimSwiper) : "undefined" != typeof module ? module.exports = e :
			t.prototype.SimSwiper = e
	} else {
		SimSwiper = e;
	}
	SimSwiper.prototype.$ = e(null, null, true);
})(this, function (el, conf, ext) {
	var ID_VERSION = "ID.VERSION." + new Date().getMilliseconds() + "" + parseInt(Math.random() * 10000);
	var object_contains = function (obj, key) {
		if (!obj || !key) {
			return false;
		} else {
			if (is_object(obj)) {
				return obj[key] !== undefined;
			} else {
				return false;
			}
		}
	}
	var is_document = function (el) {
		return el && (el instanceof Element || el instanceof Document || el instanceof DocumentFragment);
	}
	var is_boolean = function (bool) {
		return typeof bool === 'boolean';
	}
	var set_props = function (el, props, call) {
		if (!el) {
			return;
		} else if (call && typeof call === "function") {
			for (var key in props) {
				if (Object.prototype.hasOwnProperty.call(props, key)) {
					var element = props[key];
					call(el, key, element);
				}
			}
		}
	}
	function throttle(func, delay) {// 节流
		var lastTime = 0;
		return function () {
			var args = arguments;
			var now = Date.now();
			if (now - lastTime >= delay) {
				func.apply(this, args);
				lastTime = now;
			}
		}
	}
	var is_vaild = function (d) {
		return d === undefined || d === null || d === NaN || d === Infinity || d === false;
	}
	String.prototype.toNumber = function () {
		if (!this) {
			return null;
		}
		var arr = this.trim().split("");
		var i = 0;
		var len = arr.length;
		var numStr = "";
		var first_tag = true;
		while (i < len) {
			var content = arr[i];
			var isNumber = isNaN(content);
			if (content === "." && first_tag) {
				numStr = numStr + content;
				first_tag = false;
			} else if (!isNumber) {
				numStr = numStr + content;
			}
			i++;
		}
		if (numStr) {
			return Number(numStr) | null
		}
	}
	var isNumber = function (n) {
		return !isNaN(parseFloat(n)) && isFinite(n);
	}
	var is_json = function (o) {
		try {
			JSON.stringify(o);
			return true;
		} catch (err) {
			return false;
		}
	}
	var is_object = function (obj, check_blank) {
		if (undefined === check_blank) {
			check_blank = false
		}
		try {
			return obj && is_json(obj) && typeof obj === "object" && Reflect.ownKeys(obj).length >= (
				check_blank ? 1 : 0);
		} catch (err) {
			if (err.number === -2146823279) {
				var t = false;
				for (var o in obj) {
					t = true;
					break;
				}
				return t;
			} else {
				return false;
			}
		}
	}
	var object_assign = function (target) {
		var args = arguments;
		if (args.length < 1) { return null; }
		if (Object.assign === undefined) {
			'use strict';
			if (target == null) { throw new TypeError('Cannot convert undefined or null to object'); }
			target = Object(target);
			for (var index = 1; index < args.length; index++) {
				var source = args[index];
				if (source != null) {
					for (var key in source) {
						if (Object.prototype.hasOwnProperty.call(source, key)) {
							target[key] = source[key];
						}
					}
				}
			}
			return target;
		} else {
			for (var index = 1; index < args.length; index++) {
				var source = args[index];
				Object.assign(target, source);
			}
			return target;
		}
	}
	var str_is_empty = function (str) {
		if (!str || typeof str !== "string") {
			return true;
		}
		return str.trim().length === 0;
	}
	var array_not_empty = function (arr) {
		return (arr && arr.length > 0);
	}
	var is_array = function (arr, check_blank) {
		if (undefined === check_blank) {
			check_blank = false
		}
		return arr && typeof arr === "object" && (check_blank ? array_not_empty(arr) : arr.length !== undefined) && arr instanceof Array;
	}
	var is_function = function (f) {
		return f && typeof f === "function";
	}

	var is_str = function (str) {
		if (str_is_empty(str)) {
			return false;
		} else {
			return Object.prototype.toString.call(str) === '[object String]'
		}
	}
	var get_style = function (el, prop) {
		var _el = undefined;
		if (!el) {
			return prop;
		} else if (is_document(el)) {
			_el = el;
		} else {
			_el = el.$el;
		}
		if (!prop) {
			return _el.getBoundingClientRect();
		} else if (prop && typeof prop === "string") {
			_el.getBoundingClientRect()[prop];
		}
	}
	var ua = window.navigator.userAgent;
	var msie = ua.indexOf('MSIE ');
	var has_class = function (el, class_name) {
		if (msie > 0) {
			return new RegExp('(^|\\s)' + class_name + '(\\s|$)').test(el.className);
		}
		return el.classList.contains(class_name);
	}
	var is_window = function (e) {
		return e && e === window;
	}
	/**声明响应式 */
	var to_ref = function (target, key, callback) {
		if (!target && !key && typeof key !== "string" && !target[key]) {
			return;
		}
		Object.defineProperty(target, key, {
			set: function (newValue) {
				if (is_function(callback)) {
					callback.call(target, [newValue])
				}
			}
		})
	}
	var is_mobile = function () {
		return (/Android|iPhone|iPad|X11|Mac OS X/i.test(navigator.userAgent));
	}
	var $ = function (o, parent) {
		if (parent) {
			root = parent;
			ctx = root.text();
		}
		var _el = undefined;
		if (o === undefined) {
			_el = document.createDocumentFragment();
		} else if (is_document(o)) {
			_el = o;
		} else if (!str_is_empty(o)) {
			var CLASS = /^[.]/g.test(o);
			var ID = /^[#]/g.test(o);
			if (CLASS || ID) {
				var els = document.querySelectorAll(o),
					len = els.length;
				_el = len === 1 ? els[0] : els;
			} else if (/<[a-z]+[1-6]?\b[^>]*>(.*?)|<\/[a-z]+[1-6]?>/g.test(o)) {
				try {
					var parse = new DOMParser().parseFromString(o, "text/html");
					_el = parse.body.firstChild;
				} catch (err) {
					console.error("dom 解析失败", err);
				}
			} else {
				var els = document.querySelectorAll(o);
				if (els) {
					var len = els.length;
					_el = len === 1 ? els[0] : els;
				}
			}
		} else if (is_window(o)) {
			_el = o;
		} else {
			_el = o.$el;
		}
		var g = {
			enableReactModel: false,
			$el: _el,
			events: [],
			id: null,
			setId: function (id) {
				if (id) {
					this.id = id;
				}
			},
			getId: function () {
				return this.id;
			},
			ready: function (call) {
				if (is_function(call)) {
					if (is_window(this.$el)) {
						this.$el.onload = function () {
							call(this.$el);
						}
					} else if (is_document(this.$el)) {
						try {
							this.on("DOMContentLoaded", function () {
								call.call(this.$el);
							}, {
								once: true
							});
						} catch (err) {
							void (err);
						}
					}
				}
				return undefined;
			},
			has: function (func1, func2) {
				if (is_function(func1)) { // 判断当前元素是否存在
					if (is_array(this.$el)) {
						if (this.$el.length > 0) {
							func1.call(this.$el, []);
						} else {
							if (func2 && is_function(func2)) {
								func2.call(this, []);
							}
						}
					} else {
						if (this.$el) {
							func1.call(this.$el, []);
						} else {
							if (func2 && is_function(func2)) {
								func2.call(this, []);
							}
						}
					}
				}
				return this;
			},
			add_attr: function (node, k, v, is_class, id) {
				if (is_class === undefined) {
					is_class = false;
				}
				if (id !== ID_VERSION) {
					throw new Error();
				}
				if (is_document(node)) {
					if (is_class) {
						node.classList.add(v);
					} else {
						node.setAttribute(k, v);
					}
				}
				return undefined;
			},
			eq: function (index) {
				if (!index || index < 0) {
					return this;
				} else {
					this.$el = this.$el[index];
				}
				return this;
			},
			siblings: function (name) {
				var t = this;
				if (str_is_empty(name)) {
					return t;
				}
				var _el = t.$el;
				var CLASS = /^[.]/g.test(name);
				var ID = /^[#]/g.test(name);

				function find_sib(el) {
					var children = el.parentElement.children,
						res = [];
					if (children && children.length) {
						var i = 0,
							len = children.length;
						while (i < len) {
							var element = children[i];
							if (element !== _el) {
								if (name) {
									var type = CLASS ? 0 : (ID ? 1 : -1);
									if (type === -1 && element.tageName.toLocaleLowerCase() === name) {
										res.push(element);
									} else {
										res.push(element);
									}
								} else {
									res.push(element);
								}
							}
							i++;
						}
					}
					return res;
				}
				if (!is_array(_el) && is_document(_el)) {
					t.$el = find_sib(_el);
				}
				return t;
			},
			attr: function (prop) {
				var t = this;
				if (is_object(prop, true)) {
					set_props(this.$el, prop, function (e, k, v) {
						var is_class = k === "class";
						if (is_array(e, true)) {
							e.forEach(function (item) {
								t.add_attr(item, k, v, is_class, ID_VERSION);
							});
						} else {
							t.add_attr(e, k, v, is_class, ID_VERSION)
						}
					});
				}
				return this;
			},
			className: function (id, name, add) {
				if (ID_VERSION !== id) {
					throw new Error("禁止访问");
				}
				if (!name || typeof name !== "string" || name === "") {
					return;
				}
				var reg = new RegExp('(^|\\s)' + name + '(\\s|$)', 'g');
				function _in(el) {
					if (el instanceof DocumentFragment) {
						return;
					}
					if (add) {
						if (msie > 0) {
							el.className = (el.className ? el.className + ' ' : '') + name;
						} else {
							el.classList.add(name);
						}
					} else {
						if (msie > 0) {
							el.className = el.className.replace(reg, ' ').replace(/^\s+|\s+$/g, '');
						} else {
							el.classList.remove(name);
						}
					}
				}
				if (is_array(this.$el, true)) {
					this.$el.forEach(function (item) {
						_in(item);
					})
				} else if (is_document(this.$el)) {
					_in(this.$el);
				}
			},
			removeClass: function (name) {
				this.className(ID_VERSION, name, false);
				return this;
			},
			addClass: function (name) {
				this.className(ID_VERSION, name, true);
				return this;
			},
			delay: function (call, time) {
				if (time < 0) {
					call();
					return this;
				}
				var _t = this.$el;
				var node_list = [];
				if (is_document(_t)) {
					node_list.push(_t);
				} else if (is_array(_t)) {
					node_list = _t;
				}
				if (is_function(call)) {
					var t = setTimeout(function () {
						clearTimeout(t);
						node_list.forEach(function (item) {
							call.call(item);
						});
						t = null;
					}, time);
				}
				return this;
			},
			css: function (prop) {
				if (is_object(prop, true)) {
					set_props(this.$el, prop, function (e, k, v) {
						if (is_array(e, true)) {
							e.forEach(function (item) {
								item.style[k] = v;
							});
						} else if (is_document(e)) {
							e.style[k] = v;
						}
					});
					return this;
				} else {
					if (is_str(prop)) {
						return get_style(this.$el)[prop];
					} else {
						console.error('invaild param');
						void (0);
					}
				}
			},
			add: function (node) {
				var _el = this.$el;
				var tag = is_array(_el, true);
				function _push(element, insert_content) {
					if (!insert_content) {
						return;
					}
					if (tag) {
						var i = 0,
							len = element.length;
						for (; i < len; i++) {
							element[i].appendChild(insert_content);
						}
					} else if (is_document(_el)) {
						element.appendChild(insert_content);
					}
				}
				if (is_array(node, true)) {
					var vm = $();
					node.forEach(function (e) {
						vm.add(e);
					});
					_push(this.$el, vm.$el);
				} else if (is_document(node)) {
					_push(this.$el, node);
				} else if (is_object(node) && node.$el !== undefined) {
					_push(this.$el, node.$el);
				} else {
					void (0);
				}
				return this;
			},
			remove: function () {
				var this_el = this.$el;
				if (is_array(this_el, false)) {
					if (this_el.length > 0) {
						var parent = this_el[0].parentNode;
						this_el.forEach(function (item) {
							if (item) {
								try {
									parent.removeChild(item);
								} catch (err) {
									void (err)
								}
							}
						});
					}
				} else {
					this_el.parentNode.removeChild(this_el);
				}
				return this;
			},
			clone: function (copy_child) {
				if (undefined === copy_child) {
					copy_child = true;
				}
				if (is_array(this.$el, true)) {
					var arr = [];
					this.$el.forEach(function (e) {
						arr.push(e.cloneNode(copy_child));
					});
					return arr;
				} else if (is_document(this.$el)) {
					return this.$el.cloneNode(copy_child);
				} else {
					return this.$el;
				}
			},
			size: function () {
				if (!this.$el) {
					return 0;
				} else if (is_array(this.$el)) {
					return this.$el.length;
				} else {
					return 1;
				}
			},
			children: function (name) {
				if (!this.$el) {
					this.$el = [];
					return this;
				}
				var list = [];
				var first_floor_child = this.$el.children;
				if (!name) {
					this.$el = first_floor_child;
					return this;
				}
				var _find = function (node) {
					if (!node) {
						return this;
					}
					var len = node.length;
					var i = 0;
					for (; i < len; ++i) {
						var every_node = node[i];
						try {
							if (array_not_empty(every_node.children, true)) {
								_find(every_node.children);
							}
							var _pirex = name.replace(".", "");
							var __has = has_class(every_node, _pirex);
							if (__has) {
								list.push(every_node);
							}
						} catch (err) {
							throw new Error(err);
						}
					}
				}
				_find(first_floor_child);
				this.$el = list;
				return this;
			},
			each: function (call, error) {
				if (is_function(call) && this.$el) {
					if (this.$el.length > 0) {
						for (var key in this.$el) {
							var item = this.$el[key];
							if (is_document(item)) {
								call.call(key, item);
							}
						}
					} else {
						if (is_window(error)) {
							error.call({}, ["当前集合不可迭代", 2])
						}
					}
				}
				return this;
			},
			toggleClass: function (name) {
				var t = this;
				var temp_list = [];
				if (is_array(t.$el, true)) {
					t.$el.forEach(function (item) {
						temp_list.push(item);
					});
				} else if (is_document(t.$el)) {
					temp_list.push(t.$el);
				} else {
					temp_list = null;
				}
				if (temp_list && temp_list.length > 0) {
					temp_list.forEach(function (item) {
						if (has_class(item, name)) {
							t.removeClass(name);
						} else {
							t.addClass(name);
						}
					})
				}
				return this;
			},
			text: function (val) {
				var str_empty = str_is_empty(val);
				if (is_document(this.$el)) {
					if (str_empty) {
						return this.$el.innerText;
					} else {
						this.$el.innerText = val;
						return this;
					}
				} else if (is_array(this.$el, true)) {
					var contentText = "";
					this.$el.forEach(function (item) {
						if (str_empty) {
							contentText = contentText + item.innerText;
						} else {
							item.innerText = val;
						}
					});
					if (str_empty) {
						return contentText;
					} else {
						return this;
					}
				}
			},
			get: function (idx) {
				if (undefined === idx) {
					idx = 0;
				}
				if (this.$el && this.$el.length) {
					this.$el = this.$el[idx];
				}
				return this;
			},
			on: function (event, func, opt) {
				if (!event || !func || typeof func !== "function") {
					console.error("params error");
					return;
				}
				var t = this;
				var el = t.$el;
				if (is_window(el)) {
					el = window;
				}
				var _opt = opt || {
					passive: false,
					capture: true
				};
				t.bind_event(ID_VERSION, el, function (e) {
					if (!e) {
						console.warn("无法为对象", e, "绑定事件");
						return;
					}
					e.addEventListener(event, func, _opt);
				});
				return this;
			},
			bind_event: function (number, el, call) {
				if (number !== ID_VERSION) {
					return;
				} else if (is_function(call) && (is_document(el) || is_window(el))) {
					call(el);
				} else if (is_array(el, true)) {
					for (var ev in el) {
						var _el = el[ev];
						if (is_document(_el) && is_function(call)) {
							call(el[ev]);
						}
					}
				}
			},
			off: function (event, fun, opt) {
				var el = this.$el;
				var _opt = {
					passive: false,
					capture: true
				} || opt;
				this.bind_event(ID_VERSION, el, function (el) {
					if (is_array(el)) {
						el.forEach(function (_func, index) {
							_func.removeEventListener(event, fun, _opt);
						})
					} else {
						el.removeEventListener(event, fun, _opt);
					}
				});
				return this;
			},
			hover: function (func, func2) {
				if (is_function(func)) {
					this.on("mouseenter", func, {
						passive: false,
						capture: false
					});
				}
				if (is_function(func2)) {
					this.on("mouseleave", func2, {
						passive: false,
						capture: false
					});
				}
				return this;
			},
			press: function (func, func2) {
				if (is_function(func)) {
					this.on("mousedown", func);
				}
				if (is_function(func2)) {
					this.on("mouseup", func2);
				}
			},
			hasAttr: function (attr) {
				if (!attr || typeof attr !== "string") {
					return false;
				} else if (is_document(this.$el)) {
					return this.$el.hasAttribute(attr);
				} else if (is_array(this.$el, true)) {
					var has_attr = false;
					this.$el.forEach(function (item) {
						if (item.hasAttribute(attr)) {
							has_attr = true;
						}
					});
					return has_attr;
				} else {
					return false;
				}
			},
			hasClass: function (name) {
				var _ = this.$el;
				var t = false;
				if (!name || typeof name !== "string") {
					t = false;
				}
				else if (is_document(_)) {
					t = has_class(_, name);
				}
				else if (is_array(_)) {
					_.forEach(function (item) {
						if (item) {
							t = t && has_class(item, name);
						}
					});
				}
				return t;
			}
		};
		return g;
	}
	if (ext) {
		return $;
	}
	var root = $(el);
	if (!(el) || root.size() === 0) {
		console.error("找不到父容器", el);
	} else {
		var def_config = {
			accelerate: false, //禁用硬件加速
			direction: "horizontal", // 播放方向
			ease: "ease", // 过渡动画
			freeMode: false, // 惯性滑动
			disabvarouch: false, // 关闭触摸
			autoplay: false, // 自动播放
			lazy: undefined, // 懒加载 {prop:xx,enable:boolean}
			loop: false, // 无限循环
			pagination: undefined, // 指示点
			slide: null, // 滑块
			num: 0, // 子滑块数量 包含复制的
			realNum: 0, // 视觉滑块数量，不包含循环复制的
			width: 0, // 父容器宽度
			height: 0, // 父容器高度
			duration: 300, // 过渡时间
			parent: root, // 父容器
			defaultIndex: 0, // 默认滑块显示下标
			on: null,
			realIndex: 0,
			itemsClass: "swiper-items",// 滑块类
			slideClass: "swiper-slider",// item 类名
			swiperClass: "swiper-container", // 父容器命名
			wrapperClass: "swiper-wrapper", // 包裹命名
			wrapNode: undefined,
			effect: "slide"
		};
		var base = {
			rootEl: root.$el
		};
		var endx = 0;
		var swiper_items;
		Object.freeze(base);
		if (conf && typeof conf === "object" && Object.keys(conf).length > 0) {
			def_config = object_assign(def_config, conf);
			root.addClass(def_config.swiperClass);
		}
		conf = null;
		def_config.is_mobile = is_mobile();
		var TOUCH_EVENT = {
			"down": def_config.is_mobile ? "touchstart" : msie === -1 ? "pointerdown" : "mousedown",//
			"move": def_config.is_mobile ? "touchmove" : msie === -1 ? "pointermove" : "mousemove",
			"up": def_config.is_mobile ? "touchend" : msie === -1 ? "pointerup" : "mouseup", //
			"cancel": def_config.is_mobile ? "touchcancel" : msie === -1 ? "pointercancel" : "mouseleave" //
		};
		var gutter = def_config.gutter || 0;
		var j = (function () {
			var slider = $('<div class="' + def_config.slideClass + '"></div>');
			var layout_style = def_config.direction === "horizontal" ? 0 : 1;
			def_config.slide = slider;
			swiper_items = root.children("." + def_config.itemsClass);
			if (swiper_items.size() === 0) {
				throw new Error("找不到滑块元素，请确保父容器下存在 class 为 " + def_config.itemsClass + " 的子元素");
			}
			swiper_items.remove();
			var clone_swipers = swiper_items.clone(); // 最终复制的节点
			if (def_config.loop) {
				var last = swiper_items.get(0).clone();
				clone_swipers.push(last);
			}
			var root_size = get_style($(el));
			var size = clone_swipers.length;
			var style_config = {
				height: undefined,
				width: undefined
			}
			try {
				var s = $(el).children("." + def_config.wrapperClass)
					.add(slider);
				def_config.wrapNode = s;
				if (s.size() === 0) {
					throw new SyntaxError('找不到命名空间\t' + def_config.wrapperClass);
				}
				function set_children_layout() {
					root_size = get_style($(el));
					var lay_opt = undefined;
					if (layout_style === 1) { // 判断方向
						style_config.height = root_size.height * size + "px";
						lay_opt = {
							width: (root_size.width) + "px",
							height: (root_size.height - gutter) + "px",
							marginTop: gutter / 2 + "px",
							marginBottom: gutter / 2 + "px"
						};
					} else if (layout_style === 0) {
						style_config.width = root_size.width * size + "px";
						lay_opt = {
							width: (root_size.width - gutter) + "px",
							height: (root_size.height) + "px",
							marginLeft: gutter / 2 + "px",
							marginRight: gutter / 2 + "px"
						};
					}
					$(el).addClass((def_config.direction !== "vertical") ? 'horizontal' : 'vertical');
					swiper_items = $(el).children("." + def_config.itemsClass).css(lay_opt).css({
						boxSizing: "border-box"
					});
					if (swiper_items.size() === 0) {
						throw new SyntaxError('找不到命名空间\t' + def_config.wrapperClass);
					}
					def_config.width = root_size.width;
					def_config.height = root_size.height;
					slider.css(style_config);
				}
				slider.add(clone_swipers);
				set_children_layout();
				if (def_config.loop) {
					def_config.num = size - 1;
				} else {
					def_config.num = size;
				}
				/* 空间 */
				return {
					set_children_layout: set_children_layout
				}
			} catch (e) {
				console.error(e);
			}
		});
		def_config.slide = null;
		var _j = new j();
		var isVertical = def_config.direction === "vertical";
		var distance = -1;
		function refresh_layout() {
			get_style(def_config.slide.get(0));
		}

		function setDistance() {
			distance = isVertical ? def_config.height : def_config.width
		}
		setDistance();
		var index = def_config.defaultIndex > def_config.num ? def_config.num - 1 : def_config.defaultIndex;
		function update_data() {// 更新数据
			var _el = $(el);
			var width = _el.css("width");
			var height = _el.css("height");
			def_config.height = height;
			def_config.width = width;
			endx = isVertical ? index * def_config.height : index * def_config.width;
			setDistance();
		}
		function init_swiper() {
			var _target = {
				index: 0,
				translate: 0
			}
			/** 自动播放计时器 */
			var timer = null;
			var isIe = navigator.appVersion.indexOf("Trident") !== -1;
			var isHover = false;
			/** 触摸 - 已修复多点触控问题 */
			var is_press = false;
			var startx = 0;
			var starty = 0; // 垂直于滑动方向的起始坐标，用于判断手势方向
			var move_direction = null; // 手势主轴方向：main(与轮播同向) | cross(与轮播垂直)
			var track_id = null; // 当前主触摸点标识，用于忽略多点触控中的其他手指
			var is_left = false;
			var movex = 0;
			var is_move = false;
			var last_touch_time = 0;
			var last_touch_pos = 0;
			var flick_velocity = 0;
			var images = new Array();
			var link_tag = null;
			var stop_element = ["A", "IMG", "TEXT", "BUTTON"];
			var active_class_name = "swiper-slide-active";
			function is_stop_element(el) {
				return stop_element.indexOf(el.tagName) !== -1;
			}
			function __(e) {
				if (e) {
					e.stopPropagation();
					if (!def_config.is_mobile) {
						e.preventDefault();
					}
				}
			}
			auto_play();
			function next(e) { // 下一页
				__(e);
				index += 1;
				if (def_config.loop) {
					if (index > def_config.num) {
						index = 0;
						animate(index * distance, 0);
						refresh_layout();
						index = 1;
					}
				} else {
					if (index >= def_config.num) {
						index = 0;
					}
				}
				animate(index * distance, def_config.duration);
				set_postion();
			}
			function prev(e) {
				__(e);
				index--;
				if (def_config.loop) {
					if (index < 0) {
						index = def_config.num;
						animate(index * distance, 0);
						refresh_layout();
						index = def_config.num - 1;
					}
				} else {
					if (index < 0) {
						index = def_config.num - 1;
					}
				}
				animate(index * distance, def_config.duration);
				set_postion();
			}
			// 设置页码
			function set_page() {
				var b = def_config.pagination;
				var _el = undefined;
				var clickable = true;
				if (b && is_str(b)) {
					_el = b;
				} else if (object_contains(b, "el")) {
					_el = b.el;
					clickable = b.click;
				}
				var __set_index = function (e) {
					if (!e) {
						return 0;
					}
					var _ridx = e[0] === def_config.num ? 0 : e[0];
					def_config.realIndex = _ridx;
					var sel_item = swiper_items.$el[_ridx];
					var isLast = _ridx === 0;
					if (def_config.lazy && (def_config.lazy.enable === true || def_config.lazy.enable === undefined)) {
						load_image(sel_item, isLast);
					}
					return _ridx;
				}
				if (_el) {
					$(_el).has(function () {
						var idx = 0,
							len = def_config.num,
							_vm = $(),
							_this = $(this),
							active = "pagination-items-active";
						var click_item;
						function click_event(e, el) {
							$(el).addClass(active).siblings().removeClass(active);
							index = e;
							animate(e * distance, def_config.duration, def_config.ease,
								set_postion);
						}
						while (idx < len) {
							if (idx === index) {
								click_item = $("<span index = " + idx + " class='pagination-items " +
									active + "'></span>");
							} else {
								click_item = $("<span index=" + idx + " class='pagination-items'></span>");
							}
							if (clickable) {
								click_item.on("click", function () {
									click_event(this.getAttribute("index").toNumber(), this);
								});
							}
							_vm.add(click_item);
							idx += 1;
						}
						_this.add(_vm);
						var children = _this.children();
						if (children.$el) {
							to_ref(_target, "index", function (e) { // 监听索引变化
								var _ridx = __set_index(e);
								var i = 0;
								for (; i < len; i++) {
									if (i === _ridx) {
										$(children.$el[_ridx]).addClass(active);
									} else {
										$(children.$el[i]).removeClass(active);
									}
								}
							});
						}
					});
				} else {
					to_ref(_target, "index", function (e) { // 监听索引变化
						__set_index(e);
					});
				}
			}
			/** 初始化布局 */
			function __init__layout() {
				animate(index * distance, 0);
				if (object_contains(def_config.on, "init")) {
					def_config.on.init(this);
				}
				set_page();
			}

			function set_postion() {
				endx = index * distance;
				_target.index = index;
				_target.translate = -endx;
				return;
			}
			if (object_contains(def_config.on, "change") && is_function(def_config.on.change)) {
				to_ref(def_config, "realIndex", function (e) {
					def_config.on.change.call(this, def_config, e[0]);
				})
			}
			/** 初始化前后切换按钮 */
			function _bind_keydown(is_bind) {
				if (is_bind === undefined) { throw Error("unsupport type of params") };
				var key_opt = {
					nextCode: isVertical ? 40 : 39,
					prevCode: isVertical ? 38 : 37
				}
				var _ = function (e) {
					if (!e.repeat && isHover === true) {
						if (e.keyCode === key_opt.nextCode) {
							next(e);
						} else if (e.keyCode === key_opt.prevCode) {
							prev(e);
						}
					}
				}
				$(document).on("keydown", _);
			}
			function init_nav() {
				if (object_contains(def_config, "navigator")) {
					var imdate = def_config.duration <= 300;
					if (object_contains(def_config.navigator, "next")) {
						$(def_config.navigator.next).on("click", imdate ? next : throttle(next, def_config.duration));
					}
					if (object_contains(def_config.navigator, "prev")) {
						$(def_config.navigator.prev).on("click", imdate ? prev : throttle(prev, def_config.duration));
					}
					if (object_contains(def_config.navigator, "key") && def_config.navigator['key'] === true) {
						_bind_keydown(true);
					}
				}
				// 鼠标滚轮操作
				if (object_contains(def_config, "mouseWheel") && (is_boolean(def_config['mouseWheel']) || is_object(def_config['mouseWheel']))) {
					var isTop = false;
					var event_name = "wheel";
					var reverse = def_config['mouseWheel'].reverse === true;// 反方向
					var _fc = throttle(function (e) {
						isTop = reverse ? (e.deltaY > 0) : (e.deltaY < 0);
						if (isTop) {
							prev();
						} else {
							next();
						}
					}, def_config.duration);
					var mouseWheel = function (e) {
						e.stopPropagation();
						pre_defalut(e);
						_fc(e);
					}
					$(el).on(event_name, mouseWheel);
				}
			}

			function pause_slider() {
				if (is_vaild(def_config.autoplay)) {
					return;
				}
				$(document).on("visibilitychange", function () {
					if (document.hidden) {
						play_slide(false)
					} else {
						play_slide(true)
					}
				})
			}

			function auto_play(uncheck) {
				if (!uncheck) {
					if (def_config.autoplay === false || def_config.autoplay === undefined) {
						return;
					}
				}
				var delay_time = 2000;
				if (object_contains(def_config, "autoplay")) {
					if (typeof def_config.autoplay === "number") {
						delay_time = def_config.autoplay;
					}
					if (timer === null) {
						timer = setInterval(function () {
							next();
						}, delay_time);
					}
				}
			}

			function play_slide(play, uncheck) {
				if (!play) {
					stop_play();
				} else {
					auto_play(uncheck);
				}
			}
			if (object_contains(def_config, "autoplay") && !isIe) {
				$(el).hover(function (e) {
					__(e);
					isHover = true;
					play_slide(false);
				}, function (e) {
					__(e);
					isHover = false;
					play_slide(true);
				});
			}
			function stop_play() {
				clearInterval(timer);
				timer = null;
			}
			function _accelerate(dis) {
				var _ = undefined;
				if (def_config.accelerate) {// 关闭
					_ = (isVertical ? {
						top: -(dis) + "px"
					} : {
						left: -(dis) + "px"
					});
				} else {
					var u = isVertical ? "translate3d(0," + -(dis) + "px,0)" : "translate3d(" + -(dis) + "px,0,0)";
					_ = {
						transform: u
					}
				}
				return _;
			}
			function animate(dis, duration, ease, call) {
				if (undefined === ease) {
					ease = "ease";
				}
				if (def_config.effect === "slide") {
					var transform = _accelerate(dis);
					var _op = {
						backfaceVisibility: "hidden",
						willChange: "transform",
						transition: ("all " + duration + "ms " + def_config.ease),
					}
					var styleSheet = object_assign({}, transform, _op);
					def_config.slide.css(styleSheet);
				}
				if (is_function(call)) {
					call();
				}
			}
			if (object_contains(def_config.on, "transition") && is_function(def_config.on.transition)) {
				to_ref(_target, "translate", function (e) {
					var t = e[0];
					def_config.on.transition.call(_target, t)
				});
			}
			function compute_index(dis) {
				var thold = is_left ? 0.34 : -0.34;
				var val = Math.abs(dis) / distance;
				var i = Math.round(val + thold);
				return i;
			}
			function pre_defalut(e) {
				e.stopPropagation();
				if ((!def_config.is_mobile && e) || isVertical) {
					e.preventDefault();
				}
			}

			function load_image(item, last) {
				if ($(item).hasClass(active_class_name)) {
					return;
				} else {
					$(item).addClass(active_class_name);
				}

				images.push(item.getElementsByTagName("img"));
				if (last && def_config.loop) {
					images.push(swiper_items.$el[def_config.num].getElementsByTagName("img"));
					$(swiper_items.$el[def_config.num]).addClass(active_class_name);
				}
				if (images && images.length > 0) {
					var prop = def_config.lazy && def_config.lazy.prop ? def_config.lazy.prop : "data-src";
					for (var j = 0; j < images.length; j++) {
						var img_list = images[j];
						if (!img_list) {
							continue;
						}
						for (var i = 0; i < img_list.length; i++) {
							var img = img_list[i];
							var data_src = img.getAttribute(prop);
							if (data_src) {
								img.setAttribute("src", data_src);
								img.removeAttribute(prop);
							}
						}
					}
				}
			}
			// 触摸开始
			function touch_start(e) {
				if (e.type !== TOUCH_EVENT['down'] || (e.button && e.button !== 0)) {
					return;
				}
				// 多点触控：已有主触摸点在拖动时，忽略后续按下的手指
				if (is_press) {
					return;
				}
				play_slide(false);
				link_tag = e.target;
				var touch = def_config.is_mobile ? e.targetTouches[0] : e;
				track_id = (def_config.is_mobile && touch) ? touch.identifier : null;
				startx = touch[isVertical ? "clientY" : "clientX"];
				starty = touch[isVertical ? "clientX" : "clientY"];
				if (!def_config.is_mobile && is_stop_element(link_tag)) {
					__(e);
				}
				move_direction = null;
				is_press = true;
				var b_el = def_config.is_mobile ? this : document;
				$(b_el).on(TOUCH_EVENT["move"], function (e) {
					touch_move(e);
				});
				is_move = false;
				link_tag_event(is_move, e.target);
			}
			var edge = 0;
			function touch_move(e) {
				if (!is_press) {
					return;
				}
				e.stopPropagation();
				var touch = null;
				if (def_config.is_mobile) {
					// 多点触控：只跟踪主触摸点，避免其他手指干扰
					var touches = e.touches || e.targetTouches || e.changedTouches;
					if (track_id !== null && track_id !== undefined) {
						for (var _i = 0; _i < touches.length; _i++) {
							if (touches[_i].identifier === track_id) {
								touch = touches[_i];
								break;
							}
						}
						if (!touch) {
							return;
						}
					} else if (touches.length > 0) {
						touch = touches[0];
					}
				} else {
					touch = e;
				}
				if (!touch) {
					return;
				}
				var x = touch[isVertical ? "clientY" : "clientX"];
				var y = touch[isVertical ? "clientX" : "clientY"];
				var dx = x - startx;
				var dy = y - starty;
				// 滑动方向判断：仅当拖动方向与轮播方向一致时才阻止默认行为，避免影响页面滚动
				if (move_direction === null && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
					move_direction = Math.abs(dx) > Math.abs(dy) ? "main" : "cross";
				}
				if (!def_config.is_mobile || move_direction === "main") {
					e.preventDefault();
				}

				movex = x - startx - endx;
				_target.translate = movex;
				var _now = (new Date()).getTime();
				if (last_touch_time > 0) {
					var _dt = _now - last_touch_time;
					if (_dt > 0) {
						flick_velocity = (x - last_touch_pos) / _dt;
					}
				}
				last_touch_time = _now;
				last_touch_pos = x;
				is_left = (x - startx) < 0;
				var max_translate = distance * (def_config.loop ? def_config.num : def_config.num - 1);
				is_move = Math.abs(x - startx) >= 5;// 检测是否为点击
				if (!is_move) {
					def_config.slide.addClass("swiper-drab");
				}
				var bound = 0;// 边界判定
				var rever = -movex;
				if (rever < 0) {
					bound = -1;// 左边界
				}
				else if (rever > 0 && rever > max_translate) {
					bound = 1;
				}
				else {
					bound = 0;
				}
				if (def_config.loop) {
					if (bound === 1) {
						var v = 0;
						index = v;
						endx = v;
						animate(v, 0);
					} else if (bound === -1) {
						index = def_config.num;
						endx = max_translate;
						animate(-movex, 0);
					} else {
						index = compute_index(movex);
					}
				} else {
					index = compute_index(movex);
					if (bound === 1) {
						edge = -0.8;
						index = def_config.num - 1;
					} else if (bound === -1) {
						edge = 0.8;
						index = 0;
					} else {
						edge = 0;
					}
				}
				var offset_x = (Math.abs(movex) - index * (distance)) * edge;
				animate(-(movex - offset_x), 0);

			}
			// 处理A标签的点击事件
			function link_tag_event(e, _e) {
				if (is_document(_e)) {
					if (_e.tagName === "A") {
						var tag_a = $(_e);
						if (!e) {
							tag_a.off("click", __);
						} else {
							tag_a.on("click", __);
						}
					}
				}
			}
			function touch_end(e) {
				if (def_config.is_mobile && e.type === TOUCH_EVENT['up'] && track_id !== null && track_id !== undefined) {
					// 多点触控：只有主触摸点抬起时才结束拖动
					var _ended = false;
					var _changed = e.changedTouches;
					for (var _i = 0; _i < _changed.length; _i++) {
						if (_changed[_i].identifier === track_id) {
							_ended = true;
							break;
						}
					}
					if (!_ended) {
						return;
					}
				}
				track_id = null;
				__(e);
				var e_target = e.target;
				if (e_target === link_tag) {
					link_tag_event(is_move, e_target);
				}
				def_config.slide.removeClass("swiper-drab");
				if (!isHover) {
					play_slide(true);
				}
				if (!is_press) {
					return;
				}
				edge = 0;
				is_press = false;
				if (def_config.freeMode) {
					var momentum_dist = 0;
					var _now = (new Date()).getTime();
					var _dt = _now - last_touch_time;
					if (_dt > 0 && _dt < 300 && Math.abs(flick_velocity) > 0.05) {
						momentum_dist = flick_velocity * 400;
					}
					var adjusted_movex = movex + momentum_dist;
					var max_translate = distance * (def_config.loop ? def_config.num : def_config.num - 1);
					if (def_config.loop) {
						if (adjusted_movex > 0) {
							adjusted_movex = 0;
							index = 0;
						} else if (Math.abs(adjusted_movex) > max_translate) {
							adjusted_movex = -max_translate;
							index = def_config.num;
						} else {
							index = compute_index(adjusted_movex);
						}
					} else {
						if (adjusted_movex > 0) {
							adjusted_movex = 0;
							index = 0;
						} else if (Math.abs(adjusted_movex) > max_translate) {
							adjusted_movex = -max_translate;
							index = def_config.num - 1;
						} else {
							index = compute_index(adjusted_movex);
						}
					}
					endx = index * distance;
					_target.index = index;
					_target.translate = -endx;
					animate(index * distance, def_config.duration);
				} else {
					set_postion();
					animate(index * distance, def_config.duration, def_config.ease);
				}
			}
			function __init__touch() {
				var rootEl = $(el);
				var slider_el = rootEl.children("." + def_config.slideClass);
				if (!def_config.disabvarouch) {
					var touch_action = isVertical ? "pan-x" : "pan-y";
					rootEl.css({ touchAction: touch_action, msTouchAction: touch_action });
					slider_el.css({ touchAction: touch_action, msTouchAction: touch_action });
					slider_el.on(TOUCH_EVENT['down'], touch_start);
					def_config.is_mobile ? slider_el.on(TOUCH_EVENT["up"], touch_end) : $(document).on(TOUCH_EVENT["up"], touch_end);
					def_config.is_mobile ? slider_el.on(TOUCH_EVENT["cancel"], touch_end) : $(document).on(TOUCH_EVENT["cancel"], touch_end);
				} else {
					rootEl.addClass("swiper-no-touch");
				}
				set_postion();
			}
			__init__layout();
			init_nav();
			auto_play();
			pause_slider();
			__init__touch();
			return {
				to: function () {
					animate(index * distance, 0);
				},
				_next:function(){
					next();
				},
				_prev:function(){
					prev();
				},
				_play_slide:function(){
					play_slide(true,true);
				},
				slideTo:function(i){
					if(isNumber(i) && i >= 0 && i < def_config.num){
						animate(i * distance, def_config.duration, def_config.ease,function(){
							 index=i
						});
					}
				}
			}
		}
		var inits = new init_swiper(def_config);
		var __time = null;
		$(window).on("resize", function () {
			clearTimeout(__time);
			__time = setTimeout(function () {
				_j.set_children_layout();
				update_data();
				inits.to();
			}, 240)
		});
	}
	return {
		$: $,
		ID_VERSION: ID_VERSION,
		next:function() {
			inits._next();
		},
		prev:function() {
			inits._prev();
		},
		play:function() {
			inits.play_slide(true,true);
		},
		stop:function() {
			inits._play_slide(false,true);
		},
		slideTo:function(i){

			inits.slideTo(i-1);
		}
	};
});