/**
 * Defines toast style depending on method name
 * @param target any
 * @param propertyKey SnotifyTypeType
 * @param descriptor PropertyDescriptor
 * @returns value: ((...args: any[]) => any)
 */
export function SetToastType(target, propertyKey, descriptor) {
    return {
        value(...args) {
            args[0].config = {
                ...args[0].config,
                type: propertyKey
            };
            return descriptor.value.apply(this, args);
        }
    };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2V0LXRvYXN0LXR5cGUuZGVjb3JhdG9yLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbmctYWx0LXNub3RpZnkvc3JjL2xpYi9kZWNvcmF0b3JzL3NldC10b2FzdC10eXBlLmRlY29yYXRvci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7Ozs7O0dBTUc7QUFDSCxNQUFNLFVBQVUsWUFBWSxDQUFDLE1BQVcsRUFBRSxXQUE0QixFQUFFLFVBQThCO0lBQ3BHLE9BQU87UUFDTCxLQUFLLENBQUMsR0FBRyxJQUFXO1lBQ2pCLElBQUksQ0FBQyxDQUFDLENBQWEsQ0FBQyxNQUFNLEdBQUc7Z0JBQzVCLEdBQUksSUFBSSxDQUFDLENBQUMsQ0FBYSxDQUFDLE1BQU07Z0JBQzlCLElBQUksRUFBRSxXQUFXO2FBQ2xCLENBQUM7WUFDRixPQUFPLFVBQVUsQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztRQUM1QyxDQUFDO0tBQ0YsQ0FBQztBQUNKLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBTbm90aWZ5VHlwZVR5cGUgfSBmcm9tICcuLi90eXBlcy9zbm90aWZ5LXR5cGUudHlwZSc7XG5pbXBvcnQgeyBTbm90aWZ5IH0gZnJvbSAnLi4vaW50ZXJmYWNlcy9zbm90aWZ5LmludGVyZmFjZSc7XG5cbi8qKlxuICogRGVmaW5lcyB0b2FzdCBzdHlsZSBkZXBlbmRpbmcgb24gbWV0aG9kIG5hbWVcbiAqIEBwYXJhbSB0YXJnZXQgYW55XG4gKiBAcGFyYW0gcHJvcGVydHlLZXkgU25vdGlmeVR5cGVUeXBlXG4gKiBAcGFyYW0gZGVzY3JpcHRvciBQcm9wZXJ0eURlc2NyaXB0b3JcbiAqIEByZXR1cm5zIHZhbHVlOiAoKC4uLmFyZ3M6IGFueVtdKSA9PiBhbnkpXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBTZXRUb2FzdFR5cGUodGFyZ2V0OiBhbnksIHByb3BlcnR5S2V5OiBTbm90aWZ5VHlwZVR5cGUsIGRlc2NyaXB0b3I6IFByb3BlcnR5RGVzY3JpcHRvcikge1xuICByZXR1cm4ge1xuICAgIHZhbHVlKC4uLmFyZ3M6IGFueVtdKSB7XG4gICAgICAoYXJnc1swXSBhcyBTbm90aWZ5KS5jb25maWcgPSB7XG4gICAgICAgIC4uLihhcmdzWzBdIGFzIFNub3RpZnkpLmNvbmZpZyxcbiAgICAgICAgdHlwZTogcHJvcGVydHlLZXlcbiAgICAgIH07XG4gICAgICByZXR1cm4gZGVzY3JpcHRvci52YWx1ZS5hcHBseSh0aGlzLCBhcmdzKTtcbiAgICB9XG4gIH07XG59XG4iXX0=